import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { insertOrderSchema, insertNotificationSchema, type OrderItem } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // WebSocket server for real-time notifications
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  // Schedule cleanup of old orders and notifications every hour
  const CLEANUP_INTERVAL = 60 * 60 * 1000; // 1 hour in milliseconds
  
  const performCleanup = async () => {
    try {
      await storage.cleanupOldOrders();
      await storage.cleanupOldNotifications();
      console.log('Cleanup completed - removed orders and notifications older than 24 hours');
    } catch (error) {
      console.error('Error during cleanup:', error);
    }
  };

  // Run cleanup immediately on startup and then every hour
  performCleanup();
  setInterval(performCleanup, CLEANUP_INTERVAL);

  // Broadcast to all connected admin clients
  const broadcastToAdmins = (data: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  };

  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    // Send initial data
    ws.send(JSON.stringify({ 
      type: 'connected',
      message: 'Connected to D-Gastro24 notifications'
    }));

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  // API Routes

  // Get all menu items
  app.get("/api/menu", async (req, res) => {
    try {
      const items = await storage.getAllMenuItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });

  // Create new order
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);

      // Parse order items for notification
      const orderItems: OrderItem[] = JSON.parse(orderData.items);
      const itemNames = orderItems.map(item => `${item.quantity}x ${item.name}`).join(', ');

      // Create notification
      const notification = await storage.createNotification({
        orderId: order.id,
        tableNumber: order.tableNumber,
        message: `Neue Bestellung: ${itemNames}`,
        type: "order",
        read: false,
      });

      // Broadcast to admin clients
      broadcastToAdmins({
        type: 'new_order',
        order,
        notification
      });

      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid order data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create order" });
      }
    }
  });

  // Get all orders
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Update order status
  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || typeof status !== 'string') {
        return res.status(400).json({ message: "Status is required" });
      }

      const order = await storage.updateOrderStatus(id, status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Create status update notification
      const statusMessages = {
        preparing: 'wird zubereitet',
        ready: 'ist fertig',
        completed: 'wurde abgeholt'
      };

      if (statusMessages[status as keyof typeof statusMessages]) {
        const notification = await storage.createNotification({
          orderId: order.id,
          tableNumber: order.tableNumber,
          message: `Tisch ${order.tableNumber} - Bestellung ${statusMessages[status as keyof typeof statusMessages]}`,
          type: "status_update",
          read: false,
        });

        // Broadcast to admin clients
        broadcastToAdmins({
          type: 'status_update',
          order,
          notification
        });
      }

      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order status" });
    }
  });

  // Get all notifications
  app.get("/api/notifications", async (req, res) => {
    try {
      const notifications = await storage.getAllNotifications();
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  // Get unread notifications
  app.get("/api/notifications/unread", async (req, res) => {
    try {
      const notifications = await storage.getUnreadNotifications();
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch unread notifications" });
    }
  });

  // Mark notification as read
  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      const { id } = req.params;
      const notification = await storage.markNotificationAsRead(id);
      
      if (!notification) {
        return res.status(404).json({ message: "Notification not found" });
      }

      // Broadcast to admin clients
      broadcastToAdmins({
        type: 'notification_read',
        notification
      });

      res.json(notification);
    } catch (error) {
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  // Get daily stats
  app.get("/api/stats/today", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      const now = new Date();
      
      // Calculate the start of "business day" which resets at 9:00 AM
      // If it's currently before 9:00 AM, use yesterday 9:00 AM as start
      // If it's after 9:00 AM, use today 9:00 AM as start
      const businessDayStart = new Date();
      
      if (now.getHours() >= 9) {
        // After 9:00 AM today - start counting from today 9:00 AM
        businessDayStart.setHours(9, 0, 0, 0);
      } else {
        // Before 9:00 AM today - count from yesterday 9:00 AM
        businessDayStart.setDate(businessDayStart.getDate() - 1);
        businessDayStart.setHours(9, 0, 0, 0);
      }

      const todayOrders = orders.filter(order => {
        const orderDate = new Date(order.createdAt || 0);
        return orderDate >= businessDayStart;
      });

      const todayRevenue = todayOrders.reduce((sum, order) => {
        return sum + parseFloat(order.totalAmount);
      }, 0);

      res.json({
        todayOrders: todayOrders.length,
        todayRevenue: todayRevenue.toFixed(2)
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch daily stats" });
    }
  });

  return httpServer;
}
