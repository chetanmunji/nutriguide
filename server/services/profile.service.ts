import { prisma } from '../prisma';
import type { ProfileInput } from '@shared/schema';

export class ProfileService {
  async getProfile(userId: string) {
    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    return profile;
  }

  async updateProfile(userId: string, data: ProfileInput) {
    // Check if profile exists
    const existingProfile = await prisma.profile.findUnique({
      where: { userId },
    });

    if (existingProfile) {
      // Update existing profile
      return await prisma.profile.update({
        where: { userId },
        data,
      });
    } else {
      // Create new profile
      return await prisma.profile.create({
        data: {
          ...data,
          userId,
        },
      });
    }
  }
}

export const profileService = new ProfileService();
