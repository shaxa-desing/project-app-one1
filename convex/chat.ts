import { query, mutation, action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";
import OpenAI from "openai";

export const createChatSession = mutation({
  args: {
    childId: v.id("children"),
    category: v.string(),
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

    return await ctx.db.insert("chatSessions", {
      childId: args.childId,
      category: args.category,
      messages: [],
    });
  },
});

export const addMessage = mutation({
  args: {
    sessionId: v.id("chatSessions"),
    role: v.union(v.literal("child"), v.literal("ai")),
    content: v.string(),
    type: v.union(v.literal("text"), v.literal("voice"), v.literal("activity")),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    const newMessage = {
      role: args.role,
      content: args.content,
      timestamp: Date.now(),
      type: args.type,
    };

    await ctx.db.patch(args.sessionId, {
      messages: [...session.messages, newMessage],
    });

    return newMessage;
  },
});

export const getChatSession = query({
  args: { sessionId: v.id("chatSessions") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.sessionId);
  },
});

export const generateAIResponse = action({
  args: {
    sessionId: v.id("chatSessions"),
    childMessage: v.string(),
    childAge: v.string(),
    category: v.string(),
  },
  handler: async (ctx, args) => {
    // Using the bundled OpenAI for AI responses
    const openai = new OpenAI({
      baseURL: process.env.CONVEX_OPENAI_BASE_URL,
      apiKey: process.env.CONVEX_OPENAI_API_KEY,
    });

    const systemPrompt = `You are KidsAi, a friendly AI tutor for children aged ${args.childAge}. 
    You're helping with ${args.category}. Keep responses:
    - Simple and age-appropriate
    - Encouraging and positive
    - Interactive when possible
    - Under 100 words
    - Include emojis to make it fun
    
    If appropriate, suggest a quick activity like "Let's count together!" or "Can you find something blue?"`;

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: args.childMessage },
      ],
      max_tokens: 150,
    });

    const aiResponse = response.choices[0].message.content || "I'm here to help! What would you like to learn?";

    // Add the AI response to the chat session
    await ctx.runMutation(api.chat.addMessage, {
      sessionId: args.sessionId,
      role: "ai",
      content: aiResponse,
      type: "text",
    });

    return aiResponse;
  },
});
