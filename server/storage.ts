import { 
  type User, 
  type InsertUser, 
  type MenuItem, 
  type InsertMenuItem,
  type Order,
  type InsertOrder,
  type Notification,
  type InsertNotification,
  type Invitation,
  type InsertInvitation,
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
  
  // Invitation methods
  getAllInvitations(): Promise<Invitation[]>;
  getInvitation(id: string): Promise<Invitation | undefined>;
  getInvitationByCode(code: string): Promise<Invitation | undefined>;
  createInvitation(invitation: InsertInvitation): Promise<Invitation>;
  updateInvitation(id: string, invitation: Partial<Invitation>): Promise<Invitation | undefined>;
  incrementInvitationUsage(id: string): Promise<Invitation | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private menuItems: Map<string, MenuItem>;
  private orders: Map<string, Order>;
  private notifications: Map<string, Notification>;
  private invitations: Map<string, Invitation>;

  constructor() {
    this.users = new Map();
    this.menuItems = new Map();
    this.orders = new Map();
    this.notifications = new Map();
    this.invitations = new Map();
    
    // Initialize with default menu items and invitations
    this.initializeDefaultMenu();
    this.initializeDefaultInvitations().catch(console.error);
  }

  private initializeDefaultMenu() {
    const defaultItems: InsertMenuItem[] = [
      // GETRÄNKE - Alkoholfrei
      { itemNumber: "200", name: "Coca Cola", description: "", price: "5.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 1 },
      { itemNumber: "201", name: "Big Cola", description: "", price: "10.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 2 },
      { itemNumber: "202", name: "Mezzo-Mix", description: "", price: "5.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 3 },
      { itemNumber: "203", name: "Sprite", description: "", price: "4.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 4 },
      { itemNumber: "204", name: "Fanta", description: "", price: "5.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 5 },
      { itemNumber: "205", name: "Cola Light", description: "", price: "5.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 6 },
      { itemNumber: "206", name: "Cola Zero", description: "", price: "5.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 7 },
      { itemNumber: "207", name: "Wasser Still", description: "", price: "3.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 8 },
      { itemNumber: "208", name: "Wasser Spritzig", description: "", price: "3.00", category: "Getränke", subcategory: "Alkoholfrei", sortOrder: 9 },
      
      // GETRÄNKE - Energy
      { itemNumber: "210", name: "Red Bull", description: "", price: "5.00", category: "Getränke", subcategory: "Energy", sortOrder: 10 },
      { itemNumber: "211", name: "Smirnoff ice", description: "", price: "5.00", category: "Getränke", subcategory: "Energy", sortOrder: 11 },
      { itemNumber: "212", name: "Oragin", description: "", price: "4.00", category: "Getränke", subcategory: "Energy", sortOrder: 12 },

      // GETRÄNKE - Fresh Juice
      { itemNumber: "220", name: "Orange", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 20 },
      { itemNumber: "221", name: "Orangen Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 21 },
      { itemNumber: "222", name: "Pineapple", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 22 },
      { itemNumber: "223", name: "Ananas Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 23 },
      { itemNumber: "224", name: "Watermelon", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 24 },
      { itemNumber: "225", name: "Wassermelonen Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 25 },
      { itemNumber: "226", name: "Mix Juice", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 26 },
      { itemNumber: "227", name: "Gemischten Saft", description: "", price: "5.00", category: "Getränke", subcategory: "Fresh Juice", sortOrder: 27 },

      // GETRÄNKE - Wein
      { itemNumber: "230", name: "Dry wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 30 },
      { itemNumber: "231", name: "Red wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 31 },
      { itemNumber: "232", name: "White Wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 32 },
      { itemNumber: "233", name: "White sweet wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 33 },
      { itemNumber: "234", name: "Red sweet wine", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 34 },
      { itemNumber: "235", name: "Rose Wein", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 35 },
      { itemNumber: "236", name: "Prosecco", description: "", price: "30.00", category: "Getränke", subcategory: "Wein", sortOrder: 36 },

      // GETRÄNKE - Bier
      { itemNumber: "240", name: "Heineken", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 40 },
      { itemNumber: "241", name: "Guiness", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 41 },
      { itemNumber: "242", name: "Corona", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 42 },
      { itemNumber: "243", name: "Becks", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 43 },
      { itemNumber: "244", name: "Warsteiner", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 44 },
      { itemNumber: "245", name: "Krombacher Radler", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 45 },
      { itemNumber: "246", name: "Pils", description: "", price: "5.00", category: "Getränke", subcategory: "Bier", sortOrder: 46 },

      // GETRÄNKE - Shot
      { itemNumber: "250", name: "Jack Daniel Cola", description: "", price: "10.00", category: "Getränke", subcategory: "Shot", sortOrder: 50 },
      { itemNumber: "251", name: "Redbull", description: "", price: "10.00", category: "Getränke", subcategory: "Shot", sortOrder: 51 },
      { itemNumber: "252", name: "Havanna rum shot", description: "", price: "4.00", category: "Getränke", subcategory: "Shot", sortOrder: 52 },
      { itemNumber: "253", name: "Gin tonic", description: "", price: "10.00", category: "Getränke", subcategory: "Shot", sortOrder: 53 },
      { itemNumber: "254", name: "Jägermeister shot", description: "", price: "4.00", category: "Getränke", subcategory: "Shot", sortOrder: 54 },
      { itemNumber: "255", name: "Hennessy", description: "", price: "10.00", category: "Getränke", subcategory: "Shot", sortOrder: 55 },
      { itemNumber: "256", name: "Wodka Tonic", description: "", price: "10.00", category: "Getränke", subcategory: "Shot", sortOrder: 56 },
      { itemNumber: "257", name: "Remy Martin", description: "", price: "5.00", category: "Getränke", subcategory: "Shot", sortOrder: 57 },
      { itemNumber: "258", name: "Ciroc", description: "", price: "5.00", category: "Getränke", subcategory: "Shot", sortOrder: 58 },
      { itemNumber: "259", name: "Martell", description: "", price: "5.00", category: "Getränke", subcategory: "Shot", sortOrder: 59 },

      // GETRÄNKE - Cognac
      { itemNumber: "270", name: "Hennessy", description: "", price: "100.00", category: "Getränke", subcategory: "Cognac", sortOrder: 70 },
      { itemNumber: "271", name: "Hennessy VSOP", description: "", price: "130.00", category: "Getränke", subcategory: "Cognac", sortOrder: 71 },
      { itemNumber: "272", name: "Remy Martin", description: "", price: "100.00", category: "Getränke", subcategory: "Cognac", sortOrder: 72 },
      { itemNumber: "273", name: "Remy Martin VSOP", description: "", price: "120.00", category: "Getränke", subcategory: "Cognac", sortOrder: 73 },
      { itemNumber: "274", name: "Martell", description: "", price: "90.00", category: "Getränke", subcategory: "Cognac", sortOrder: 74 },

      // GETRÄNKE - Wodka
      { itemNumber: "275", name: "Absolut", description: "", price: "60.00", category: "Getränke", subcategory: "Wodka", sortOrder: 75 },
      { itemNumber: "276", name: "Ciroc", description: "", price: "90.00", category: "Getränke", subcategory: "Wodka", sortOrder: 76 },
      { itemNumber: "277", name: "Grey Goose", description: "", price: "120.00", category: "Getränke", subcategory: "Wodka", sortOrder: 77 },

      // GETRÄNKE - Whiskey
      { itemNumber: "280", name: "Johnnie Walker Red Label", description: "", price: "60.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 80 },
      { itemNumber: "281", name: "Johnnie walker Black label", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 81 },
      { itemNumber: "282", name: "Johnnie gold label", description: "", price: "100.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 82 },
      { itemNumber: "283", name: "Johnnie Blue Label", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 83 },
      { itemNumber: "284", name: "CHIVAS", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 84 },
      { itemNumber: "285", name: "Baileys", description: "", price: "70.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 85 },
      { itemNumber: "286", name: "Baileys Strawberry", description: "", price: "80.00", category: "Getränke", subcategory: "Whiskey", sortOrder: 86 },

      // GETRÄNKE - Champagne
      { itemNumber: "290", name: "Moet Chandon Brut", description: "", price: "120.00", category: "Getränke", subcategory: "Champagne", sortOrder: 90 },
      { itemNumber: "291", name: "Moet Chandon Rose", description: "", price: "140.00", category: "Getränke", subcategory: "Champagne", sortOrder: 91 },
      { itemNumber: "292", name: "Moet Chandon Ice", description: "", price: "140.00", category: "Getränke", subcategory: "Champagne", sortOrder: 92 },
      { itemNumber: "293", name: "Dom Perignon", description: "", price: "340.00", category: "Getränke", subcategory: "Champagne", sortOrder: 93 },
      { itemNumber: "294", name: "Luc Belaiere Rose Fantome", description: "", price: "80.00", category: "Getränke", subcategory: "Champagne", sortOrder: 94 },

      // GETRÄNKE - Sekt
      { itemNumber: "300", name: "Hugo", description: "", price: "30.00", category: "Getränke", subcategory: "Sekt", sortOrder: 100 },
      { itemNumber: "301", name: "Henkel Sekt", description: "", price: "30.00", category: "Getränke", subcategory: "Sekt", sortOrder: 101 },
      { itemNumber: "302", name: "Mumm extra dry", description: "", price: "30.00", category: "Getränke", subcategory: "Sekt", sortOrder: 102 },
      { itemNumber: "303", name: "Apero Spritz", description: "", price: "30.00", category: "Getränke", subcategory: "Sekt", sortOrder: 103 },
      { itemNumber: "304", name: "Freixenst", description: "", price: "30.00", category: "Getränke", subcategory: "Sekt", sortOrder: 104 },

      // GETRÄNKE - Cocktails
      { itemNumber: "320", name: "Mojito", description: "Rum, lime juice,simple syrup and fresh mint.", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 120 },
      { itemNumber: "321", name: "Classic Margarita", description: "Tequila mixed with sugar and lime", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 121 },
      { itemNumber: "322", name: "Royal Martini", description: "Freshly brewed expresso mixed with rum & lime", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 122 },
      { itemNumber: "323", name: "Raspberry Mojito", description: "Rum stirred with raspberry, fresh mint, lime & sugar", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 123 },
      { itemNumber: "324", name: "Old Fashion", description: "Whiskey,bitter,sugar and garnish.", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 124 },
      { itemNumber: "325", name: "Tequila Sunrise", description: "Tequila, orange Juice and Grenadine syrup.", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 125 },
      { itemNumber: "326", name: "Comospolitan", description: "Vodka, ginger beer, ice and lime", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 126 },
      { itemNumber: "327", name: "Mai Tai", description: "Rum, fresh lime juice, orange ligueur and syrup.", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 127 },
      { itemNumber: "328", name: "Sex On The Beach", description: "Vodka, peach tree, lemon juice, Grenadine, orange juice & pineaple.", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 128 },
      { itemNumber: "329", name: "Pinacolada", description: "Cocomilk, pineaple juice, white rum", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 129 },
      { itemNumber: "330", name: "Long Island", description: "Tequila, vodka, rum, gin, triple sec & lemon juice", price: "10.00", category: "Getränke", subcategory: "Coctails", sortOrder: 130 },
      { itemNumber: "331", name: "STG Special", description: "", price: "8.00", category: "Getränke", subcategory: "Coctails", sortOrder: 131 },

      // GETRÄNKE - Hot Drinks
      { itemNumber: "340", name: "Coffee", description: "", price: "4.00", category: "Getränke", subcategory: "Hot Drinks", sortOrder: 140 },
      { itemNumber: "341", name: "Cappuccino", description: "", price: "4.00", category: "Getränke", subcategory: "Hot Drinks", sortOrder: 141 },
      { itemNumber: "342", name: "Tea", description: "", price: "2.00", category: "Getränke", subcategory: "Hot Drinks", sortOrder: 142 },

      // GERICHTE - Fingerfood
      { itemNumber: "F1", name: "Snacks", description: "(puff puff/meatpie/fishroll/moi moi/akara)", price: "3.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 200 },
      { itemNumber: "F2", name: "Pommes ( French fries )", description: "", price: "5.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 201 },
      { itemNumber: "F3", name: "Yam fries", description: "", price: "5.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 202 },
      { itemNumber: "F4", name: "Plantain ( fried )", description: "", price: "5.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 203 },
      { itemNumber: "F5", name: "Beef Suya", description: "", price: "2.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 204 },
      { itemNumber: "F6", name: "Goat Suya", description: "", price: "2.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 205 },
      { itemNumber: "F7", name: "Chicken Suya", description: "", price: "2.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 206 },
      { itemNumber: "F8", name: "Gizzard & Plantain", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 207 },
      { itemNumber: "F9", name: "Fish Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 208 },
      { itemNumber: "F10", name: "Goat Meat Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 209 },
      { itemNumber: "F11", name: "Assorted Meat Pepper Soup", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 210 },
      { itemNumber: "F12", name: "Asun Goat Meat", description: "", price: "5.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 211 },
      { itemNumber: "F13", name: "Fried Chicken & Pommes", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 212 },
      { itemNumber: "F14", name: "Grilled Fish & Salat", description: "", price: "15.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 213 },
      { itemNumber: "F15", name: "Chicken Wings bq", description: "", price: "10.00", category: "Gerichte", subcategory: "Fingerfood", sortOrder: 214 },

      // GERICHTE - Main Dishes
      { itemNumber: "M1", name: "JOLLOF RICE", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 300, imageUrl: "/images/jollof-rice_1754263927653_400.avif" },
      { itemNumber: "M2", name: "FRED RICE", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 301 },
      { itemNumber: "M3", name: "WHITE RICE", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 302 },
      { itemNumber: "M4", name: "STEW", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 303 },
      { itemNumber: "M5", name: "AYEMENSE", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 304 },
      { itemNumber: "M6", name: "OKRO SOUP & FUFU", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 305 },
      { itemNumber: "M7", name: "OGBONO SOUP", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 306 },
      { itemNumber: "M8", name: "EGUSI SOUP & POUNDO", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 307, imageUrl: "/images/egusi_1754263628408_400.avif" },
      { itemNumber: "M9", name: "PEPPER SOUP - goat", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 308 },
      { itemNumber: "M10", name: "PEPPER SOUP - chicken", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 309 },
      { itemNumber: "M11", name: "PEPPER SOUP - assortedmeat", description: "", price: "15.00", category: "Gerichte", subcategory: "Main Dishes", sortOrder: 310 },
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

  // Invitation methods
  async getAllInvitations(): Promise<Invitation[]> {
    return Array.from(this.invitations.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async getInvitation(id: string): Promise<Invitation | undefined> {
    return this.invitations.get(id);
  }

  async getInvitationByCode(code: string): Promise<Invitation | undefined> {
    return Array.from(this.invitations.values()).find(invitation => invitation.code === code);
  }

  async createInvitation(insertInvitation: InsertInvitation): Promise<Invitation> {
    const id = randomUUID();
    const invitation: Invitation = { 
      ...insertInvitation, 
      id,
      currentUses: 0,
      isActive: insertInvitation.isActive ?? true,
      maxUses: insertInvitation.maxUses || null,
      expiresAt: insertInvitation.expiresAt || null,
      createdBy: insertInvitation.createdBy || null,
      createdAt: new Date() 
    };
    this.invitations.set(id, invitation);
    return invitation;
  }

  async updateInvitation(id: string, updates: Partial<Invitation>): Promise<Invitation | undefined> {
    const existing = this.invitations.get(id);
    if (!existing) return undefined;
    
    const updated: Invitation = { ...existing, ...updates };
    this.invitations.set(id, updated);
    return updated;
  }

  async incrementInvitationUsage(id: string): Promise<Invitation | undefined> {
    const existing = this.invitations.get(id);
    if (!existing) return undefined;
    
    const updated: Invitation = { 
      ...existing, 
      currentUses: (existing.currentUses || 0) + 1 
    };
    this.invitations.set(id, updated);
    return updated;
  }

  private async initializeDefaultInvitations() {
    const defaultInvitations: InsertInvitation[] = [
      {
        code: "STG2025",
        name: "STG Afro Lounge 2025",
        description: "Official invitation link for STG Afro Lounge restaurant access",
        isActive: true,
        maxUses: null,
        expiresAt: null,
        createdBy: null
      },
      {
        code: "WELCOME",
        name: "Welcome Code",
        description: "General welcome invitation for new customers",
        isActive: true,
        maxUses: 100,
        expiresAt: null,
        createdBy: null
      }
    ];

    for (const invitation of defaultInvitations) {
      // Check if invitation already exists
      const existing = await this.getInvitationByCode(invitation.code);
      if (!existing) {
        await this.createInvitation(invitation);
        console.log(`Created default invitation: ${invitation.code}`);
      }
    }
  }
}

export const storage = new MemStorage();
