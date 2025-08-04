import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const seoAnalyses = pgTable("seo_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  url: text("url").notNull(),
  title: text("title"),
  description: text("description"),
  metaTags: jsonb("meta_tags"),
  openGraphTags: jsonb("open_graph_tags"),
  twitterTags: jsonb("twitter_tags"),
  score: text("score"),
  recommendations: jsonb("recommendations"),
  analyzedAt: timestamp("analyzed_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSeoAnalysisSchema = createInsertSchema(seoAnalyses).omit({
  id: true,
  analyzedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type SeoAnalysis = typeof seoAnalyses.$inferSelect;
export type InsertSeoAnalysis = z.infer<typeof insertSeoAnalysisSchema>;

// Schema for API responses
export const seoAnalysisResultSchema = z.object({
  url: z.string(),
  title: z.string().optional(),
  description: z.string().optional(),
  metaTags: z.record(z.string()).optional(),
  openGraphTags: z.record(z.string()).optional(),
  twitterTags: z.record(z.string()).optional(),
  score: z.object({
    overall: z.number(),
    basicTags: z.number(),
    openGraph: z.number(),
    twitterCards: z.number(),
  }),
  recommendations: z.array(z.object({
    type: z.enum(['error', 'warning', 'success']),
    title: z.string(),
    description: z.string(),
    priority: z.enum(['high', 'medium', 'low']),
  })),
  analyzedAt: z.string(),
});

export type SeoAnalysisResult = z.infer<typeof seoAnalysisResultSchema>;
