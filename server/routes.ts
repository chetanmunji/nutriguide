import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import cookieParser from "cookie-parser";
import { authService } from "./services/auth.service";
import { profileService } from "./services/profile.service";
import { mealService } from "./services/meal.service";
import { foodLogService } from "./services/food-log.service";
import { habitService } from "./services/habit.service";
import { groceryService } from "./services/grocery.service";
import { nutritionService } from "./services/nutrition.service";
import { authenticateToken } from "./middleware/auth";
import {
  registerSchema,
  loginSchema,
  profileSchema,
  foodLogSchema,
  habitTrackSchema,
  analyzeNutritionSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(express.json());
  app.use(cookieParser());

  // ==================== AUTH ROUTES ====================

  // POST /api/auth/register
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = registerSchema.parse(req.body);
      const result = await authService.register(data);
      
      // Set refresh token in HTTP-only cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(201).json({
        user: result.user,
        accessToken: result.accessToken,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(400).json({ error: error.message });
    }
  });

  // POST /api/auth/login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      const result = await authService.login(data);
      
      // Set refresh token in HTTP-only cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json({
        user: result.user,
        accessToken: result.accessToken,
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(401).json({ error: error.message });
    }
  });

  // POST /api/auth/refresh
  app.post("/api/auth/refresh", async (req, res) => {
    try {
      const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
      
      if (!refreshToken) {
        return res.status(401).json({ error: 'Refresh token required' });
      }

      const result = await authService.refreshAccessToken(refreshToken);
      res.json(result);
    } catch (error: any) {
      res.status(403).json({ error: error.message });
    }
  });

  // POST /api/auth/logout
  app.post("/api/auth/logout", async (req, res) => {
    try {
      const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
      
      if (refreshToken) {
        await authService.logout(refreshToken);
      }

      res.clearCookie('refreshToken');
      res.json({ message: 'Logged out successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ==================== PROFILE ROUTES ====================

  // GET /api/profile
  app.get("/api/profile", authenticateToken, async (req, res) => {
    try {
      const profile = await profileService.getProfile(req.user!.userId);
      
      if (!profile) {
        return res.status(404).json({ error: 'Profile not found' });
      }

      res.json(profile);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // PUT /api/profile
  app.put("/api/profile", authenticateToken, async (req, res) => {
    try {
      const data = profileSchema.parse(req.body);
      const profile = await profileService.updateProfile(req.user!.userId, data);
      res.json(profile);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  // ==================== MEAL ROUTES ====================

  // POST /api/meals/generate
  app.post("/api/meals/generate", authenticateToken, async (req, res) => {
    try {
      const date = req.body.date ? new Date(req.body.date) : new Date();
      const mealPlan = await mealService.generateMealPlan(req.user!.userId, date);
      res.json(mealPlan);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/meals/today
  app.get("/api/meals/today", authenticateToken, async (req, res) => {
    try {
      const mealPlan = await mealService.getTodaysMealPlan(req.user!.userId);
      res.json(mealPlan);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ==================== RECIPE ROUTES ====================

  // GET /api/recipes
  app.get("/api/recipes", async (req, res) => {
    try {
      const mealType = req.query.mealType as string | undefined;
      const recipes = await mealService.getAllRecipes(mealType);
      res.json(recipes);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/recipes/:id
  app.get("/api/recipes/:id", async (req, res) => {
    try {
      const recipe = await mealService.getRecipeById(req.params.id);
      res.json(recipe);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  // ==================== FOOD LOG ROUTES ====================

  // POST /api/food/log
  app.post("/api/food/log", authenticateToken, async (req, res) => {
    try {
      const data = foodLogSchema.parse(req.body);
      const log = await foodLogService.logFood(req.user!.userId, data);
      res.status(201).json(log);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/food/logs
  app.get("/api/food/logs", authenticateToken, async (req, res) => {
    try {
      const date = req.query.date ? new Date(req.query.date as string) : new Date();
      const logs = await foodLogService.getFoodLogs(req.user!.userId, date);
      res.json(logs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/food/summary
  app.get("/api/food/summary", authenticateToken, async (req, res) => {
    try {
      const date = req.query.date ? new Date(req.query.date as string) : new Date();
      const summary = await foodLogService.getNutritionSummary(req.user!.userId, date);
      res.json(summary);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // DELETE /api/food/log/:id
  app.delete("/api/food/log/:id", authenticateToken, async (req, res) => {
    try {
      await foodLogService.deleteLog(req.user!.userId, req.params.id);
      res.json({ message: 'Food log deleted successfully' });
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  // POST /api/food/analyze
  app.post("/api/food/analyze", async (req, res) => {
    try {
      const data = analyzeNutritionSchema.parse(req.body);
      const analysis = await nutritionService.analyzeNutrition(data.ingredients);
      res.json(analysis);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  // ==================== GROCERY LIST ROUTES ====================

  // GET /api/grocery/list
  app.get("/api/grocery/list", authenticateToken, async (req, res) => {
    try {
      const groceryList = await groceryService.getWeeklyGroceryList(req.user!.userId);
      res.json(groceryList);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/grocery/list/custom
  app.get("/api/grocery/list/custom", authenticateToken, async (req, res) => {
    try {
      const startDate = req.query.startDate ? new Date(req.query.startDate as string) : new Date();
      const endDate = req.query.endDate ? new Date(req.query.endDate as string) : new Date();
      
      const groceryList = await groceryService.generateGroceryList(
        req.user!.userId,
        startDate,
        endDate
      );
      res.json(groceryList);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ==================== HABIT ROUTES ====================

  // GET /api/habits
  app.get("/api/habits", authenticateToken, async (req, res) => {
    try {
      const habits = await habitService.getHabitsWithProgress(req.user!.userId);
      res.json(habits);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET /api/habits/:id
  app.get("/api/habits/:id", authenticateToken, async (req, res) => {
    try {
      const habit = await habitService.getHabit(req.user!.userId, req.params.id);
      res.json(habit);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  // POST /api/habits
  app.post("/api/habits", authenticateToken, async (req, res) => {
    try {
      const { name, icon, goal, unit } = req.body;
      
      if (!name || !icon || !goal || !unit) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const habit = await habitService.createHabit(req.user!.userId, {
        name,
        icon,
        goal: parseFloat(goal),
        unit,
      });
      
      res.status(201).json(habit);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // POST /api/habits/:id/track
  app.post("/api/habits/:id/track", authenticateToken, async (req, res) => {
    try {
      const data = habitTrackSchema.parse(req.body);
      const tracking = await habitService.trackHabit(req.user!.userId, req.params.id, data);
      res.json(tracking);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      res.status(404).json({ error: error.message });
    }
  });

  // DELETE /api/habits/:id
  app.delete("/api/habits/:id", authenticateToken, async (req, res) => {
    try {
      await habitService.deleteHabit(req.user!.userId, req.params.id);
      res.json({ message: 'Habit deleted successfully' });
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
