import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  children: defineTable({
    parentId: v.id("users"),
    name: v.string(),
    age: v.string(), // "3-4", "5-7", "8-10", "11+"
    interests: v.array(v.string()), // ["Math", "Stories", "Games", "Language"]
    avatar: v.optional(v.string()),
    screenTimeLimit: v.number(), // minutes per day
    progress: v.object({
      todayMinutes: v.number(),
      lessonsCompleted: v.number(),
      offlineTasksCompleted: v.number(),
    }),
  }).index("by_parent", ["parentId"]),

  chatSessions: defineTable({
    childId: v.id("children"),
    messages: v.array(v.object({
      role: v.union(v.literal("child"), v.literal("ai")),
      content: v.string(),
      timestamp: v.number(),
      type: v.union(v.literal("text"), v.literal("voice"), v.literal("activity")),
    })),
    category: v.string(), // "Math", "Reading", "Manners", "Games", "Story"
  }).index("by_child", ["childId"]),

  parentSettings: defineTable({
    parentId: v.id("users"),
    contentFilter: v.union(v.literal("strict"), v.literal("moderate"), v.literal("open")),
    notifications: v.object({
      helpRequests: v.boolean(),
      taskCompletions: v.boolean(),
      screenTimeAlerts: v.boolean(),
    }),
    approvalRequired: v.boolean(),
  }).index("by_parent", ["parentId"]),

  activities: defineTable({
    childId: v.id("children"),
    type: v.union(v.literal("lesson"), v.literal("chat"), v.literal("offline_task")),
    category: v.string(),
    description: v.string(),
    completedAt: v.number(),
    duration: v.number(), // minutes
  }).index("by_child", ["childId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
