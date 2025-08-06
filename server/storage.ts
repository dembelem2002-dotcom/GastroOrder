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
  cleanupOldOrders(): Promise<void>;
  
  // Notification methods
  getAllNotifications(): Promise<Notification[]>;
  getUnreadNotifications(): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<Notification | undefined>;
  cleanupOldNotifications(): Promise<void>;
  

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
      // GETRÄNKE - Softs (Non-Alcoholic)
      { itemNumber: "200", name: "Coca Cola", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 1 },
      { itemNumber: "201", name: "Big Cola", description: "", price: "6.00", category: "Getränke", subcategory: "Softs", sortOrder: 2 },
      { itemNumber: "202", name: "Mezzo-Mix", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 3 },
      { itemNumber: "203", name: "Sprite", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 4 },
      { itemNumber: "204", name: "Fanta", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 5 },
      { itemNumber: "205", name: "Cola Light", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 6 },
      { itemNumber: "206", name: "Cola Zero", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 7 },
      { itemNumber: "207", name: "Still Water", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 8 },
      { itemNumber: "208", name: "Sparkling Water", description: "", price: "3.00", category: "Getränke", subcategory: "Softs", sortOrder: 9 },
      
      // GETRÄNKE - Energy Drinks
      { itemNumber: "210", name: "Red Bull", description: "", price: "5.00", category: "Getränke", subcategory: "Energy Drinks", sortOrder: 10 },
      { itemNumber: "211", name: "Smirnoff Ice", description: "", price: "5.00", category: "Getränke", subcategory: "Energy Drinks", sortOrder: 11 },
      { itemNumber: "212", name: "Oragin", description: "", price: "4.00", category: "Getränke", subcategory: "Energy Drinks", sortOrder: 12 },

      // GETRÄNKE - Fresh Juice
      { itemNumber: "220", name: "Orange / Orangen Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 20 },
      { itemNumber: "221", name: "Ananas / Pineapple Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 21 },
      { itemNumber: "222", name: "Pastèque / Watermelon Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 22 },
      { itemNumber: "223", name: "Jus Mixé / Mix Juice", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 23 },

      // GETRÄNKE - Wein
      { itemNumber: "230", name: "Dry Wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 30 },
      { itemNumber: "231", name: "Red Wine", description: "", price: "25.00", category: "Getränke", subcategory: "Wein", sortOrder: 31 },
      { itemNumber: "232", name: "White Wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 32 },
      { itemNumber: "233", name: "White / Red Sweet Wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 33 },
      { itemNumber: "234", name: "Rosé Wein", description: "", price: "25.00", category: "Getränke", subcategory: "Wein", sortOrder: 34 },
      { itemNumber: "235", name: "Prosecco", description: "", price: "25.00", category: "Getränke", subcategory: "Wein", sortOrder: 35 },

      // GETRÄNKE - Bier
      { itemNumber: "240", name: "Heineken", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 40 },
      { itemNumber: "241", name: "Guiness", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 41 },
      { itemNumber: "242", name: "Corona", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 42 },
      { itemNumber: "243", name: "Becks", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 43 },
      { itemNumber: "244", name: "Warsteiner", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 44 },
      { itemNumber: "245", name: "Krombacher Radler", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 45 },
      { itemNumber: "246", name: "Pils", description: "", price: "3.00", category: "Getränke", subcategory: "Bier", sortOrder: 46 },

      // GETRÄNKE - Shots & Short Drinks
      { itemNumber: "250", name: "Jack Daniel Cola / Redbull", description: "", price: "7.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 50 },
      { itemNumber: "251", name: "Havanna Rum Shot", description: "", price: "4.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 51 },
      { itemNumber: "252", name: "Hennessy Gin Tonic", description: "", price: "8.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 52 },
      { itemNumber: "253", name: "Jägermeister Shot", description: "", price: "4.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 53 },
      { itemNumber: "254", name: "Hennessy", description: "", price: "5.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 54 },
      { itemNumber: "255", name: "Wodka Tonic", description: "", price: "8.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 55 },
      { itemNumber: "256", name: "Rémy Martin", description: "", price: "5.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 56 },
      { itemNumber: "257", name: "Ciroc", description: "", price: "5.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 57 },
      { itemNumber: "258", name: "Martell", description: "", price: "5.00", category: "Getränke", subcategory: "Shots & Short Drinks", sortOrder: 58 },

      // GETRÄNKE - Cognac
      { itemNumber: "270", name: "Hennessy", description: "", price: "90.00", category: "Getränke", subcategory: "Cognac", sortOrder: 70 },
      { itemNumber: "271", name: "Hennessy VSOP", description: "", price: "130.00", category: "Getränke", subcategory: "Cognac", sortOrder: 71 },
      { itemNumber: "272", name: "Rémy Martin", description: "", price: "100.00", category: "Getränke", subcategory: "Cognac", sortOrder: 72 },
      { itemNumber: "273", name: "Rémy Martin VSOP", description: "", price: "120.00", category: "Getränke", subcategory: "Cognac", sortOrder: 73 },
      { itemNumber: "274", name: "Martell", description: "", price: "90.00", category: "Getränke", subcategory: "Cognac", sortOrder: 74 },

      // GETRÄNKE - Vodka
      { itemNumber: "275", name: "Absolut", description: "", price: "60.00", category: "Getränke", subcategory: "Vodka", sortOrder: 75 },
      { itemNumber: "276", name: "Ciroc", description: "", price: "90.00", category: "Getränke", subcategory: "Vodka", sortOrder: 76 },
      { itemNumber: "277", name: "Grey Goose", description: "", price: "120.00", category: "Getränke", subcategory: "Vodka", sortOrder: 77 },

      // GETRÄNKE - Whiskey Bottle
      { itemNumber: "280", name: "Johnnie Walker Red Label", description: "", price: "60.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 80 },
      { itemNumber: "281", name: "Johnnie Walker Black Label", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 81 },
      { itemNumber: "282", name: "Johnnie Gold Label", description: "", price: "100.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 82 },
      { itemNumber: "283", name: "Johnnie Blue Label", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 83 },
      { itemNumber: "284", name: "Chivas", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 84 },
      { itemNumber: "285", name: "Baileys", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 85 },
      { itemNumber: "286", name: "Strawberry", description: "", price: "80.00", category: "Getränke", subcategory: "Whiskey Bottle", sortOrder: 86 },

      // GETRÄNKE - Champagne
      { itemNumber: "290", name: "Moet Chandon Brut", description: "", price: "120.00", category: "Getränke", subcategory: "Champagne", sortOrder: 90 },
      { itemNumber: "291", name: "Moet Chandon Rosé", description: "", price: "140.00", category: "Getränke", subcategory: "Champagne", sortOrder: 91 },
      { itemNumber: "292", name: "Moet Chandon Ice", description: "", price: "140.00", category: "Getränke", subcategory: "Champagne", sortOrder: 92 },
      { itemNumber: "293", name: "Dom Pérignon", description: "", price: "340.00", category: "Getränke", subcategory: "Champagne", sortOrder: 93 },
      { itemNumber: "294", name: "Luc Belaire Rosé Fantôme", description: "", price: "80.00", category: "Getränke", subcategory: "Champagne", sortOrder: 94 },

      // GETRÄNKE - Sekt
      { itemNumber: "300", name: "Hugo", description: "", price: "15.00", category: "Getränke", subcategory: "Sekt", sortOrder: 100 },
      { itemNumber: "301", name: "Henkel Sekt", description: "", price: "25.00", category: "Getränke", subcategory: "Sekt", sortOrder: 101 },
      { itemNumber: "302", name: "Mumm Extra Dry", description: "", price: "25.00", category: "Getränke", subcategory: "Sekt", sortOrder: 102 },
      { itemNumber: "303", name: "Apero Spritz", description: "", price: "25.00", category: "Getränke", subcategory: "Sekt", sortOrder: 103 },
      { itemNumber: "304", name: "Freixenet", description: "", price: "25.00", category: "Getränke", subcategory: "Sekt", sortOrder: 104 },

      // GETRÄNKE - Cocktails
      { itemNumber: "320", name: "Mojito", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 120 },
      { itemNumber: "321", name: "Classic Margarita", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 121 },
      { itemNumber: "322", name: "Royal Martini", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 122 },
      { itemNumber: "323", name: "Raspberry Mojito", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 123 },
      { itemNumber: "324", name: "Old Fashion", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 124 },
      { itemNumber: "325", name: "Tequila Sunrise", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 125 },
      { itemNumber: "326", name: "Cosmopolitan", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 126 },
      { itemNumber: "327", name: "Mai Tai", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 127 },
      { itemNumber: "328", name: "Sex on the Beach", description: "", price: "7.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 128 },
      { itemNumber: "329", name: "Pina Colada", description: "", price: "10.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 129 },
      { itemNumber: "330", name: "Long Island", description: "", price: "10.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 130 },
      { itemNumber: "331", name: "STG Special", description: "", price: "8.00", category: "Getränke", subcategory: "Cocktails", sortOrder: 131 },

      // GERICHTE - Snacks & Fingerfood
      { itemNumber: "F1", name: "Puff Puff / Meatpie / Fishroll / Moi Moi / Akara", description: "", price: "3.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 200 },
      { itemNumber: "F2", name: "Pommes (French Fries)", description: "", price: "5.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 201 },
      { itemNumber: "F3", name: "Yam Fries", description: "", price: "5.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 202 },
      { itemNumber: "F4", name: "Plantain (Fried)", description: "", price: "5.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 203 },
      { itemNumber: "F5", name: "Gizzard & Plantain", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 204 },
      { itemNumber: "F6", name: "Fish Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 205 },
      { itemNumber: "F7", name: "Goat Meat Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 206 },
      { itemNumber: "F8", name: "Assorted Meat Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 207 },
      { itemNumber: "F9", name: "Asun Goat Meat", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 208 },
      { itemNumber: "F10", name: "Fried Chicken & Pommes", description: "", price: "5.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 209 },
      { itemNumber: "F11", name: "Grilled Fish & Salad", description: "", price: "15.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 210 },
      { itemNumber: "F12", name: "Chicken Wings Barbecue", description: "", price: "10.00", category: "Gerichte", subcategory: "Snacks & Fingerfood", sortOrder: 211 },

      // GERICHTE - Main Dishes
      { itemNumber: "M1", name: "Jollof Rice", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 300 },
      { itemNumber: "M2", name: "Fred Rice", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 301 },
      { itemNumber: "M3", name: "White Rice", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 302 },
      { itemNumber: "M4", name: "Stew", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 303 },
      { itemNumber: "M5", name: "Ayemense", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 304 },
      { itemNumber: "M6", name: "Okro Soup & Fufu", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 305 },
      { itemNumber: "M7", name: "Ogbono Soup", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 306 },
      { itemNumber: "M8", name: "Egusi Soup & Poundo", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 307 },
      { itemNumber: "M9", name: "Pepper Soup (Goat)", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 308 },
      { itemNumber: "M10", name: "Pepper Soup (Chicken)", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 309 },
      { itemNumber: "M11", name: "Pepper Soup (Assorted Meat)", description: "Servi avec salade de plantain et protéine au choix", price: "10.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 310 },

      // GERICHTE - Plats Camerounais
      { itemNumber: "C1", name: "Eru", description: "", price: "15.00", category: "Gerichte", subcategory: "Plats Camerounais", sortOrder: 320 },
      { itemNumber: "C2", name: "Ndolé", description: "", price: "15.00", category: "Gerichte", subcategory: "Plats Camerounais", sortOrder: 321 },
      { itemNumber: "C3", name: "Poisson braisé", description: "", price: "20.00", category: "Gerichte", subcategory: "Plats Camerounais", sortOrder: 322 },

      // GERICHTE - Nigerian Gerichte
      { itemNumber: "N1", name: "Amala & Ewedu", description: "Traditional Nigerian yam flour with ewedu soup", price: "12.00", category: "Gerichte", subcategory: "Nigerian Gerichte", sortOrder: 330 },
      { itemNumber: "N2", name: "Pounded Yam & Egusi", description: "Nigerian pounded yam with egusi soup", price: "12.00", category: "Gerichte", subcategory: "Nigerian Gerichte", sortOrder: 331 },
      { itemNumber: "N3", name: "Eba & Okro Soup", description: "Cassava fufu with okra soup", price: "10.00", category: "Gerichte", subcategory: "Nigerian Gerichte", sortOrder: 332 },
      { itemNumber: "N4", name: "Tuwo Shinkafa", description: "Northern Nigerian rice dish", price: "12.00", category: "Gerichte", subcategory: "Nigerian Gerichte", sortOrder: 333 },
      { itemNumber: "N5", name: "Suya", description: "Spiced grilled meat skewers", price: "8.00", category: "Gerichte", subcategory: "Nigerian Gerichte", sortOrder: 334 },
    ];

    defaultItems.forEach(item => {
      const id = randomUUID();
      const menuItem: MenuItem = { 
        ...item, 
        id,
        itemNumber: item.itemNumber || null,
        description: item.description || null,
        category: item.category,
        subcategory: item.subcategory || null,
        imageUrl: item.imageUrl || null,
        preparationTime: item.preparationTime || null,
        tags: item.tags || null,
        available: item.available ?? true,
        sortOrder: item.sortOrder || 0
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
      itemNumber: item.itemNumber || null,
      description: item.description || null,
      category: item.category,
      subcategory: item.subcategory || null,
      imageUrl: item.imageUrl || null,
      preparationTime: item.preparationTime || null,
      tags: item.tags || null,
      available: item.available ?? true,
      sortOrder: item.sortOrder || 0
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
      orderType: insertOrder.orderType || "dine_in",
      tableNumber: insertOrder.tableNumber || null,
      customerName: insertOrder.customerName || null,
      customerPhone: insertOrder.customerPhone || null,
      scheduledTime: insertOrder.scheduledTime || null,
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

  async cleanupOldOrders(): Promise<void> {
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    // Remove orders older than 24 hours
    for (const [id, order] of this.orders.entries()) {
      if (new Date(order.createdAt) < twentyFourHoursAgo) {
        this.orders.delete(id);
        console.log(`Deleted old order: ${id} from ${order.createdAt}`);
      }
    }
  }

  async cleanupOldNotifications(): Promise<void> {
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    // Remove notifications older than 24 hours
    for (const [id, notification] of this.notifications.entries()) {
      if (new Date(notification.createdAt) < twentyFourHoursAgo) {
        this.notifications.delete(id);
        console.log(`Deleted old notification: ${id} from ${notification.createdAt}`);
      }
    }
  }
}

export const storage = new MemStorage();
