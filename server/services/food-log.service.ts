import { prisma } from '../prisma';
import type { FoodLogInput } from '@shared/schema';

export class FoodLogService {
  /**
   * Log a food item
   */
  async logFood(userId: string, data: FoodLogInput) {
    return await prisma.foodLog.create({
      data: {
        userId,
        date: new Date(data.date),
        mealType: data.mealType,
        foodName: data.foodName,
        calories: data.calories,
        protein: data.protein,
        carbs: data.carbs,
        fats: data.fats,
        quantity: data.quantity,
      },
    });
  }

  /**
   * Get food logs for a specific date
   */
  async getFoodLogs(userId: string, date: Date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return await prisma.foodLog.findMany({
      where: {
        userId,
        date: {
          gte: startOfDay,
          lt: endOfDay,
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  /**
   * Get nutrition summary for a specific date
   */
  async getNutritionSummary(userId: string, date: Date) {
    const logs = await this.getFoodLogs(userId, date);

    const summary = logs.reduce(
      (acc, log) => ({
        calories: acc.calories + log.calories * log.quantity,
        protein: acc.protein + log.protein * log.quantity,
        carbs: acc.carbs + log.carbs * log.quantity,
        fats: acc.fats + log.fats * log.quantity,
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );

    return {
      ...summary,
      calories: Math.round(summary.calories),
      protein: Math.round(summary.protein * 10) / 10,
      carbs: Math.round(summary.carbs * 10) / 10,
      fats: Math.round(summary.fats * 10) / 10,
      itemCount: logs.length,
    };
  }

  /**
   * Delete a food log
   */
  async deleteLog(userId: string, logId: string) {
    // Verify the log belongs to the user
    const log = await prisma.foodLog.findFirst({
      where: {
        id: logId,
        userId,
      },
    });

    if (!log) {
      throw new Error('Food log not found');
    }

    await prisma.foodLog.delete({
      where: { id: logId },
    });
  }
}

export const foodLogService = new FoodLogService();
