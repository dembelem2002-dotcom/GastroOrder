import { 
  type User, 
  type InsertUser, 
  type MenuItem, 
  type InsertMenuItem,
  type Order,
  type InsertOrder,
  type Notification,
  type InsertNotification,
  type OrderItem
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Menu methods
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, item: Partial<MenuItem>): Promise<MenuItem | undefined>;
  
  // Order methods
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByTable(tableNumber: number): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  
  // Notification methods
  getAllNotifications(): Promise<Notification[]>;
  getUnreadNotifications(): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<Notification | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;
  private orders: Map<string, Order>;
  private notifications: Map<string, Notification>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.orders = new Map();
    this.notifications = new Map();
    
    // Initialize with default menu items
    this.initializeDefaultMenu();
  }

  private initializeDefaultMenu() {
    const defaultItems: InsertMenuItem[] = [
      {
        name: "Wiener Schnitzel mit Pommes",
        description: "Zartes Kalbsschnitzel, goldbraun gebraten, serviert mit knusprigen Pommes frites und frischem Salat",
        price: "12.00",
        category: "Hauptgerichte",
        imageUrl: "https://pixabay.com/get/g02c368e059bdc918e7d7af24e7dc00636c42ccff95f5e1d3ba7f51a225913c26d6f8646b89e45a47e765f3b252a18ea2c9cc215aa541f890a5be49550e4e0e06_1280.jpg",
        preparationTime: "15-20 Min",
        tags: ["Frisch zubereitet"],
        available: true,
      },
      {
        name: "Thüringer Bratwurst mit Sauerkraut",
        description: "Original Thüringer Bratwurst gegrillt, dazu hausgemachtes Sauerkraut und Senf",
        price: "9.00",
        category: "Hauptgerichte",
        imageUrl: "https://pixabay.com/get/g02a2c79e9d41389c8561c586662082fb9262357c21200140fb99b240fca9ecf841f47557e601946d5b4ad2c30afc09c5e26db207bb21a6359108148437bb7f9d_1280.jpg",
        preparationTime: "10-15 Min",
        tags: ["Traditionell"],
        available: true,
      },
      {
        name: "Veggie-Burger Deluxe",
        description: "Hausgemachter Gemüse-Patty mit Avocado, Tomaten und Rucola im Brioche-Brötchen",
        price: "10.00",
        category: "Hauptgerichte",
        imageUrl: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=200",
        preparationTime: "12-18 Min",
        tags: ["Vegetarisch"],
        available: true,
      },
    ];

    defaultItems.forEach(item => {
      const id = randomUUID();
      const menuItem: MenuItem = { 
        ...item, 
        id,
        category: item.category || null,
        imageUrl: item.imageUrl || null,
        preparationTime: item.preparationTime || null,
        tags: item.tags || null,
        available: item.available ?? true
      };
      this.menuItems.set(id, menuItem);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Menu methods
  async getAllMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.available);
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(item: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const menuItem: MenuItem = { 
      ...item, 
      id,
      category: item.category || null,
      imageUrl: item.imageUrl || null,
      preparationTime: item.preparationTime || null,
      tags: item.tags || null,
      available: item.available ?? true
    };
    this.menuItems.set(id, menuItem);
    return menuItem;
  }

  async updateMenuItem(id: string, updates: Partial<MenuItem>): Promise<MenuItem | undefined> {
    const existing = this.menuItems.get(id);
    if (!existing) return undefined;
    
    const updated: MenuItem = { ...existing, ...updates };
    this.menuItems.set(id, updated);
    return updated;
  }

  // Order methods
  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByTable(tableNumber: number): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.tableNumber === tableNumber);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      status: insertOrder.status || "pending",
      createdAt: new Date(),
      completedAt: null 
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    
    const updated: Order = { 
      ...existing, 
      status,
      completedAt: status === 'completed' ? new Date() : existing.completedAt
    };
    this.orders.set(id, updated);
    return updated;
  }

  // Notification methods
  async getAllNotifications(): Promise<Notification[]> {
    return Array.from(this.notifications.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getUnreadNotifications(): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(notification => !notification.read)
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = { 
      ...insertNotification, 
      id,
      type: insertNotification.type || "order",
      read: insertNotification.read ?? false,
      orderId: insertNotification.orderId || null,
      createdAt: new Date() 
    };
    this.notifications.set(id, notification);
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<Notification | undefined> {
    const existing = this.notifications.get(id);
    if (!existing) return undefined;
    
    const updated: Notification = { ...existing, read: true };
    this.notifications.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
