import { prisma } from '../prisma';
import { nutritionService } from './nutrition.service';

export class MealService {
  /**
   * Generate meal plan for a user for a specific date
   */
  async generateMealPlan(userId: string, date: Date) {
    // Get user profile
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new Error('Profile not found. Please complete your profile first.');
    }

    // Calculate target calories
    const targetCalories = await nutritionService.calculateTargetCalories(userId);
    
    // Get meal distribution
    const distribution = nutritionService.getMealDistribution();

    // Calculate calories for each meal type
    const mealTargets = {
      breakfast: targetCalories * distribution.breakfast,
      lunch: targetCalories * distribution.lunch,
      dinner: targetCalories * distribution.dinner,
      snack: targetCalories * distribution.snack,
    };

    // Find matching recipes for each meal type
    const selectedRecipes = await Promise.all(
      Object.entries(mealTargets).map(async ([mealType, targetCals]) => {
        const matches = await nutritionService.findMatchingRecipes(targetCals, mealType);
        
        if (matches.length === 0) {
          return null;
        }

        // Randomly select one of the matching recipes
        const randomIndex = Math.floor(Math.random() * matches.length);
        return {
          mealType,
          recipe: matches[randomIndex],
        };
      })
    );

    // Filter out null values (meals with no matching recipes)
    const validRecipes = selectedRecipes.filter(item => item !== null);

    if (validRecipes.length === 0) {
      throw new Error('No matching recipes found for your calorie target');
    }

    // Delete existing meal plan for this date if it exists
    const existingMealPlan = await prisma.mealPlan.findFirst({
      where: {
        userId,
        date: {
          gte: new Date(date.setHours(0, 0, 0, 0)),
          lt: new Date(date.setHours(23, 59, 59, 999)),
        },
      },
    });

    if (existingMealPlan) {
      await prisma.mealPlan.delete({
        where: { id: existingMealPlan.id },
      });
    }

    // Create new meal plan
    const mealPlan = await prisma.mealPlan.create({
      data: {
        userId,
        date,
        targetCalories,
        items: {
          create: validRecipes.map(item => ({
            recipeId: item!.recipe.id,
            mealType: item!.mealType,
          })),
        },
      },
      include: {
        items: {
          include: {
            recipe: {
              include: {
                ingredients: {
                  include: {
                    ingredient: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    // Calculate protein target
    const proteinTarget = nutritionService.calculateProteinTarget(profile.weight, profile.goal);

    return {
      ...mealPlan,
      proteinTarget,
    };
  }

  /**
   * Get today's meal plan for a user
   */
  async getTodaysMealPlan(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endOfDay = new Date(today);
    endOfDay.setHours(23, 59, 59, 999);

    const mealPlan = await prisma.mealPlan.findFirst({
      where: {
        userId,
        date: {
          gte: today,
          lt: endOfDay,
        },
      },
      include: {
        items: {
          include: {
            recipe: {
              include: {
                ingredients: {
                  include: {
                    ingredient: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!mealPlan) {
      // Generate a new meal plan for today
      return await this.generateMealPlan(userId, new Date());
    }

    // Get protein target
    const profile = await prisma.profile.findUnique({
      where: { userId },
    });

    const proteinTarget = profile 
      ? nutritionService.calculateProteinTarget(profile.weight, profile.goal)
      : 0;

    return {
      ...mealPlan,
      proteinTarget,
    };
  }

  /**
   * Get all recipes
   */
  async getAllRecipes(mealType?: string) {
    return await prisma.recipe.findMany({
      where: mealType ? { mealType } : undefined,
      include: {
        ingredients: {
          include: {
            ingredient: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  /**
   * Get single recipe by ID
   */
  async getRecipeById(id: string) {
    const recipe = await prisma.recipe.findUnique({
      where: { id },
      include: {
        ingredients: {
          include: {
            ingredient: true,
          },
        },
      },
    });

    if (!recipe) {
      throw new Error('Recipe not found');
    }

    return recipe;
  }
}

export const mealService = new MealService();
