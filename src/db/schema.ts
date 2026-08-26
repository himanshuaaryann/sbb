import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  eventType: text("event_type").notNull(),
  eventDate: text("event_date"),
  guests: text("guests"),
  venue: text("venue"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
