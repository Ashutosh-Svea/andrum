import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ASP.NET Migration Notes:
// - pgTable maps to Entity Framework [Table("tableName")] attribute
// - varchar/text map to string properties
// - integer maps to int properties
// - timestamp maps to DateTime properties
// - boolean maps to bool properties
// - Use [Key] attribute for primary keys
// - Use [Required] attribute for notNull constraints

// Users table for storing user settings
// ASP.NET: Create User.cs model class with [Table("users")] attribute
export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  // Work schedule settings
  workStartTime: varchar("work_start_time", { length: 5 }).notNull().default("08:00"),
  workEndTime: varchar("work_end_time", { length: 5 }).notNull().default("17:00"),
  lunchStartTime: varchar("lunch_start_time", { length: 5 }).notNull().default("12:00"),
  lunchDuration: integer("lunch_duration").notNull().default(45),
  // Preferences
  language: varchar("language", { length: 2 }).notNull().default("en"),
  companionModeEnabled: boolean("companion_mode_enabled").notNull().default(true),
  notificationsEnabled: boolean("notifications_enabled").notNull().default(false),
  // Timestamps
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Practice history table for tracking completed practices
// ASP.NET: Create PracticeHistory.cs model class with [Table("practice_history")] attribute
export const practiceHistory = pgTable("practice_history", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  practiceId: varchar("practice_id", { length: 100 }).notNull(),
  practiceTitle: varchar("practice_title", { length: 255 }).notNull(),
  duration: integer("duration").notNull(), // in minutes
  completedAt: timestamp("completed_at").defaultNow().notNull(),
});

// Relations
// ASP.NET: Use navigation properties and [ForeignKey] attributes
export const usersRelations = relations(users, ({ many }) => ({
  practiceHistory: many(practiceHistory),
}));

export const practiceHistoryRelations = relations(practiceHistory, ({ one }) => ({
  user: one(users, {
    fields: [practiceHistory.userId],
    references: [users.id],
  }),
}));

// Insert schemas for validation
// ASP.NET: Use FluentValidation or DataAnnotations for validation
export const insertUserSchema = createInsertSchema(users).pick({
  workStartTime: true,
  workEndTime: true,
  lunchStartTime: true,
  lunchDuration: true,
  language: true,
  companionModeEnabled: true,
  notificationsEnabled: true,
});

export const insertPracticeHistorySchema = createInsertSchema(practiceHistory).pick({
  userId: true,
  practiceId: true,
  practiceTitle: true,
  duration: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPracticeHistory = z.infer<typeof insertPracticeHistorySchema>;
export type PracticeHistory = typeof practiceHistory.$inferSelect;
