import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const menuItems = pgTable("menu_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  itemNumber: text("item_number"), // Like "200", "201", "F1", "M1", etc.
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory"), // For subcategories like "Energy" under "Alkoholfrei" 
  imageUrl: text("image_url"),
  preparationTime: text("preparation_time"),
  tags: text("tags").array(),
  available: boolean("available").default(true),
  sortOrder: integer("sort_order").default(0), // For custom ordering
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tableNumber: integer("table_number"),
  items: text("items").notNull(), // JSON string of order items
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // pending, preparing, ready, completed
  orderType: text("order_type").notNull().default("dine_in"), // dine_in, takeaway
  customerName: text("customer_name"),
  customerPhone: text("customer_phone"),

  scheduledTime: timestamp("scheduled_time"), // For pickup/delivery scheduling
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").references(() => orders.id),
  tableNumber: integer("table_number").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull().default("order"), // order, status_update, payment
  read: boolean("read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const invitations = pgTable("invitations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: text("code").notNull().unique(), // Short invitation code like "STG2025"
  name: text("name").notNull(), // Display name for the invitation
  description: text("description"), // Optional description
  isActive: boolean("is_active").default(true),
  maxUses: integer("max_uses"), // Optional limit on number of uses
  currentUses: integer("current_uses").default(0),
  expiresAt: timestamp("expires_at"), // Optional expiration date
  createdBy: varchar("created_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertMenuItemSchema = createInsertSchema(menuItems).omit({
  id: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});

export const insertInvitationSchema = createInsertSchema(invitations).omit({
  id: true,
  createdAt: true,
  currentUses: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type MenuItem = typeof menuItems.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type Notification = typeof notifications.$inferSelect;

export type InsertInvitation = z.infer<typeof insertInvitationSchema>;
export type Invitation = typeof invitations.$inferSelect;

// Order item type for the items JSON field
export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}
