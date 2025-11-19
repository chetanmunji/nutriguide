import { prisma } from '../prisma';
import type { Profile } from '@prisma/client';

export class NutritionService {
  /**
   * Calculate Basal Metabolic Rate (BMR) using Mifflin-St Jeor equation
   * Men: BMR = 10W + 6.25H - 5A + 5
   * Women: BMR = 10W + 6.25H - 5A - 161
   * Where: W = weight in kg, H = height in cm, A = age in years
   */
  calculateBMR(weight: number, height: number, age: number, gender: string): number {
    const baseBMR = 10 * weight + 6.25 * height - 5 * age;
    return gender === 'male' ? baseBMR + 5 : baseBMR - 161;
  }

  /**
   * Get activity multiplier based on activity level
   */
  getActivityMultiplier(activityLevel: string): number {
    const multipliers: Record<string, number> = {
      sedentary: 1.2,      // Little or no exercise
      light: 1.375,        // Exercise 1-3 times/week
      moderate: 1.55,      // Exercise 4-5 times/week
      active: 1.725,       // Exercise 6-7 times/week
      very_active: 1.9,    // Physical job or 2x daily training
    };
    return multipliers[activityLevel] || 1.55;
  }

  /**
   * Calculate Total Daily Energy Expenditure (TDEE)
   */
  calculateTDEE(profile: Profile): number {
    const bmr = this.calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    const activityMultiplier = this.getActivityMultiplier(profile.activityLevel);
    return bmr * activityMultiplier;
  }

  /**
   * Adjust calories based on goal
   * Lose: -500 cal (1 lb/week)
   * Maintain: 0 cal
   * Gain: +300 cal (lean bulk)
   */
  adjustForGoal(tdee: number, goal: string): number {
    const adjustments: Record<string, number> = {
      lose: -500,
      maintain: 0,
      gain: 300,
    };
    return tdee + (adjustments[goal] || 0);
  }

  /**
   * Calculate target calories for a user
   */
  async calculateTargetCalories(userId: string): Promise<number> {
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new Error('Profile not found');
    }

    const tdee = this.calculateTDEE(profile);
    return Math.round(this.adjustForGoal(tdee, profile.goal));
  }

  /**
   * Calculate protein target (1.2-1.8g per kg bodyweight)
   * More protein for weight loss and muscle gain
   */
  calculateProteinTarget(weight: number, goal: string): number {
    const multipliers: Record<string, number> = {
      lose: 1.8,    // Higher protein to preserve muscle
      maintain: 1.5,
      gain: 1.6,    // Protein for muscle building
    };
    const multiplier = multipliers[goal] || 1.5;
    return Math.round(weight * multiplier);
  }

  /**
   * Calculate meal distribution (breakfast/lunch/dinner/snack)
   * Returns percentage of total calories for each meal
   */
  getMealDistribution(): Record<string, number> {
    return {
      breakfast: 0.30,  // 30%
      lunch: 0.35,      // 35%
      dinner: 0.25,     // 25%
      snack: 0.10,      // 10%
    };
  }

  /**
   * Find recipes that match target calories (±10% tolerance)
   */
  async findMatchingRecipes(targetCalories: number, mealType: string, tolerance: number = 0.1) {
    const minCalories = targetCalories * (1 - tolerance);
    const maxCalories = targetCalories * (1 + tolerance);

    return await prisma.recipe.findMany({
      where: {
        mealType,
        calories: {
          gte: minCalories,
          lte: maxCalories,
        },
      },
      include: {
        ingredients: {
          include: {
            ingredient: true,
          },
        },
      },
    });
  }

  /**
   * Analyze nutrition from ingredient list
   */
  async analyzeNutrition(ingredients: Array<{ name: string; quantity: number }>) {
    const nutritionData = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      breakdown: [] as Array<{
        name: string;
        quantity: number;
        calories: number;
        protein: number;
        carbs: number;
        fats: number;
      }>,
    };

    for (const item of ingredients) {
      // Try to find ingredient in database
      const ingredient = await prisma.ingredient.findFirst({
        where: {
          name: {
            contains: item.name,
            mode: 'insensitive',
          },
        },
      });

      if (ingredient) {
        // Calculate nutrition based on quantity (ingredient values are per 100g)
        const multiplier = item.quantity / 100;
        const itemNutrition = {
          name: ingredient.name,
          quantity: item.quantity,
          calories: ingredient.calories * multiplier,
          protein: ingredient.protein * multiplier,
          carbs: ingredient.carbs * multiplier,
          fats: ingredient.fats * multiplier,
        };

        nutritionData.calories += itemNutrition.calories;
        nutritionData.protein += itemNutrition.protein;
        nutritionData.carbs += itemNutrition.carbs;
        nutritionData.fats += itemNutrition.fats;
        nutritionData.breakdown.push(itemNutrition);
      }
    }

    // Round to 1 decimal place
    return {
      calories: Math.round(nutritionData.calories * 10) / 10,
      protein: Math.round(nutritionData.protein * 10) / 10,
      carbs: Math.round(nutritionData.carbs * 10) / 10,
      fats: Math.round(nutritionData.fats * 10) / 10,
      breakdown: nutritionData.breakdown.map(item => ({
        ...item,
        calories: Math.round(item.calories * 10) / 10,
        protein: Math.round(item.protein * 10) / 10,
        carbs: Math.round(item.carbs * 10) / 10,
        fats: Math.round(item.fats * 10) / 10,
      })),
    };
  }
}

export const nutritionService = new NutritionService();
