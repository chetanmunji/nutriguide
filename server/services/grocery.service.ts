import { prisma } from '../prisma';

export class GroceryService {
  /**
   * Generate grocery list from meal plan(s)
   */
  async generateGroceryList(userId: string, startDate: Date, endDate: Date) {
    // Get all meal plans in the date range
    const mealPlans = await prisma.mealPlan.findMany({
      where: {
        userId,
        date: {
          gte: startDate,
          lte: endDate,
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

    if (mealPlans.length === 0) {
      return {
        categories: [],
        totalItems: 0,
      };
    }

    // Aggregate ingredients by category
    const ingredientMap = new Map<string, {
      name: string;
      quantity: number;
      category: string;
      unit: string;
    }>();

    for (const mealPlan of mealPlans) {
      for (const item of mealPlan.items) {
        for (const recipeIngredient of item.recipe.ingredients) {
          const ingredient = recipeIngredient.ingredient;
          const key = ingredient.id;

          if (ingredientMap.has(key)) {
            const existing = ingredientMap.get(key)!;
            existing.quantity += recipeIngredient.quantity;
          } else {
            ingredientMap.set(key, {
              name: ingredient.name,
              quantity: recipeIngredient.quantity,
              category: ingredient.category,
              unit: 'g', // All ingredients are measured in grams in our system
            });
          }
        }
      }
    }

    // Group by category
    const categoryMap = new Map<string, typeof ingredientMap>();
    
    for (const [id, item] of ingredientMap) {
      if (!categoryMap.has(item.category)) {
        categoryMap.set(item.category, new Map());
      }
      categoryMap.get(item.category)!.set(id, item);
    }

    // Convert to array format
    const categories = Array.from(categoryMap.entries()).map(([category, items]) => ({
      category: this.formatCategoryName(category),
      items: Array.from(items.values()).map(item => ({
        name: item.name,
        quantity: this.formatQuantity(item.quantity),
        unit: item.unit,
      })),
    }));

    return {
      categories,
      totalItems: ingredientMap.size,
      startDate,
      endDate,
    };
  }

  /**
   * Get grocery list for the current week (next 7 days)
   */
  async getWeeklyGroceryList(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 7);

    return await this.generateGroceryList(userId, today, endDate);
  }

  /**
   * Format category name for display
   */
  private formatCategoryName(category: string): string {
    const categoryNames: Record<string, string> = {
      produce: 'Produce',
      protein: 'Protein',
      dairy: 'Dairy',
      grains: 'Grains',
      pantry: 'Pantry',
    };
    return categoryNames[category] || category;
  }

  /**
   * Format quantity for display
   */
  private formatQuantity(grams: number): string {
    // Convert to kg if >= 1000g
    if (grams >= 1000) {
      return `${(grams / 1000).toFixed(1)} kg`;
    }
    return `${Math.round(grams)} g`;
  }
}

export const groceryService = new GroceryService();
