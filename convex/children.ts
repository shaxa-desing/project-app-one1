import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createChild = mutation({
  args: {
    name: v.string(),
    age: v.string(),
    interests: v.array(v.string()),
    screenTimeLimit: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("children", {
      parentId: userId,
      name: args.name,
      age: args.age,
      interests: args.interests,
      screenTimeLimit: args.screenTimeLimit,
      progress: {
        todayMinutes: 0,
        lessonsCompleted: 0,
        offlineTasksCompleted: 0,
      },
    });
  },
});

export const getChildren = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return [];
    }

    return await ctx.db
      .query("children")
      .withIndex("by_parent", (q) => q.eq("parentId", userId))
      .collect();
  },
});

export const getChild = query({
  args: { childId: v.id("children") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return null;
    }

    const child = await ctx.db.get(args.childId);
    if (!child || child.parentId !== userId) {
      return null;
    }

    return child;
  },
});

export const updateProgress = mutation({
  args: {
    childId: v.id("children"),
    minutes: v.number(),
    lessonsCompleted: v.optional(v.number()),
    offlineTasksCompleted: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const child = await ctx.db.get(args.childId);
    if (!child || child.parentId !== userId) {
      throw new Error("Child not found");
    }

    await ctx.db.patch(args.childId, {
      progress: {
        todayMinutes: child.progress.todayMinutes + args.minutes,
        lessonsCompleted: child.progress.lessonsCompleted + (args.lessonsCompleted || 0),
        offlineTasksCompleted: child.progress.offlineTasksCompleted + (args.offlineTasksCompleted || 0),
      },
    });
  },
});
