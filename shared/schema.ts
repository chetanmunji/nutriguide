import { z } from "zod";

// Re-export Prisma types
export type {
  User,
  Profile,
  Ingredient,
  Recipe,
  RecipeIngredient,
  MealPlan,
  MealPlanItem,
  FoodLog,
  Habit,
  HabitTracking,
  RefreshToken,
} from "@prisma/client";

// Zod validation schemas for API requests
export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const profileSchema = z.object({
  age: z.number().int().min(1).max(120),
  gender: z.enum(["male", "female", "other"]),
  height: z.number().min(100).max(250), // cm
  weight: z.number().min(30).max(300), // kg
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "very_active"]),
  goal: z.enum(["lose", "maintain", "gain"]),
});

export const foodLogSchema = z.object({
  date: z.string().datetime(),
  mealType: z.enum(["breakfast", "lunch", "dinner", "snack"]),
  foodName: z.string(),
  calories: z.number(),
  protein: z.number(),
  carbs: z.number(),
  fats: z.number(),
  quantity: z.number().default(1),
});

export const habitTrackSchema = z.object({
  date: z.string().datetime(),
  value: z.number(),
  completed: z.boolean().optional(),
});

export const analyzeNutritionSchema = z.object({
  ingredients: z.array(z.object({
    name: z.string(),
    quantity: z.number(), // in grams
  })),
});

export const generateMealPlanSchema = z.object({
  date: z.string().datetime().optional(),
});

// TypeScript type inference from Zod schemas
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type FoodLogInput = z.infer<typeof foodLogSchema>;
export type HabitTrackInput = z.infer<typeof habitTrackSchema>;
export type AnalyzeNutritionInput = z.infer<typeof analyzeNutritionSchema>;
export type GenerateMealPlanInput = z.infer<typeof generateMealPlanSchema>;
