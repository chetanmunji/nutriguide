import { prisma } from '../prisma';
import type { HabitTrackInput } from '@shared/schema';

export class HabitService {
  /**
   * Get all habits for a user
   */
  async getUserHabits(userId: string) {
    return await prisma.habit.findMany({
      where: { userId },
      include: {
        tracking: {
          orderBy: {
            date: 'desc',
          },
          take: 30, // Last 30 days
        },
      },
    });
  }

  /**
   * Get habit by ID (with user verification)
   */
  async getHabit(userId: string, habitId: string) {
    const habit = await prisma.habit.findFirst({
      where: {
        id: habitId,
        userId,
      },
      include: {
        tracking: {
          orderBy: {
            date: 'desc',
          },
        },
      },
    });

    if (!habit) {
      throw new Error('Habit not found');
    }

    return habit;
  }

  /**
   * Track a habit for a specific date
   */
  async trackHabit(userId: string, habitId: string, data: HabitTrackInput) {
    // Verify habit belongs to user
    const habit = await this.getHabit(userId, habitId);

    const trackingDate = new Date(data.date);
    trackingDate.setHours(0, 0, 0, 0);

    // Check if already tracked for this date
    const existing = await prisma.habitTracking.findFirst({
      where: {
        habitId,
        date: trackingDate,
      },
    });

    if (existing) {
      // Update existing tracking
      return await prisma.habitTracking.update({
        where: { id: existing.id },
        data: {
          value: data.value,
          completed: data.completed ?? (data.value >= habit.goal),
        },
      });
    } else {
      // Create new tracking
      return await prisma.habitTracking.create({
        data: {
          habitId,
          date: trackingDate,
          value: data.value,
          completed: data.completed ?? (data.value >= habit.goal),
        },
      });
    }
  }

  /**
   * Calculate streak for a habit
   * Counts consecutive days backwards from the most recent completion
   */
  async calculateStreak(habitId: string): Promise<number> {
    const trackings = await prisma.habitTracking.findMany({
      where: {
        habitId,
        completed: true,
      },
      orderBy: {
        date: 'desc',
      },
    });

    if (trackings.length === 0) {
      return 0;
    }

    let streak = 1; // Start with 1 for the most recent completion
    
    // Start from the most recent completion and count backwards
    for (let i = 0; i < trackings.length - 1; i++) {
      const currentDate = new Date(trackings[i].date);
      currentDate.setHours(0, 0, 0, 0);
      
      const nextDate = new Date(trackings[i + 1].date);
      nextDate.setHours(0, 0, 0, 0);
      
      // Calculate the difference in days
      const daysDiff = Math.floor((currentDate.getTime() - nextDate.getTime()) / (1000 * 60 * 60 * 24));
      
      // If consecutive days (exactly 1 day apart), continue the streak
      if (daysDiff === 1) {
        streak++;
      } else {
        // Break found, stop counting
        break;
      }
    }

    return streak;
  }

  /**
   * Get habits with today's progress and streaks
   */
  async getHabitsWithProgress(userId: string) {
    const habits = await this.getUserHabits(userId);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return await Promise.all(
      habits.map(async (habit) => {
        // Get today's tracking
        const todayTracking = habit.tracking.find((t) => {
          const trackDate = new Date(t.date);
          trackDate.setHours(0, 0, 0, 0);
          return trackDate.getTime() === today.getTime();
        });

        // Calculate streak
        const streak = await this.calculateStreak(habit.id);

        return {
          ...habit,
          currentValue: todayTracking?.value || 0,
          completed: todayTracking?.completed || false,
          streak,
        };
      })
    );
  }

  /**
   * Create a new habit
   */
  async createHabit(userId: string, data: {
    name: string;
    icon: string;
    goal: number;
    unit: string;
  }) {
    return await prisma.habit.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  /**
   * Delete a habit
   */
  async deleteHabit(userId: string, habitId: string) {
    // Verify habit belongs to user
    const habit = await prisma.habit.findFirst({
      where: {
        id: habitId,
        userId,
      },
    });

    if (!habit) {
      throw new Error('Habit not found');
    }

    await prisma.habit.delete({
      where: { id: habitId },
    });
  }
}

export const habitService = new HabitService();
