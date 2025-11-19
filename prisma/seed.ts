import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  // Create ingredients
  console.log('Creating ingredients...');
  const ingredients = await Promise.all([
    // Proteins
    prisma.ingredient.create({
      data: {
        name: 'Chicken Breast',
        calories: 165,
        protein: 31,
        carbs: 0,
        fats: 3.6,
        category: 'protein',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Salmon Fillet',
        calories: 206,
        protein: 22,
        carbs: 0,
        fats: 13,
        category: 'protein',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Greek Yogurt',
        calories: 59,
        protein: 10,
        carbs: 3.6,
        fats: 0.4,
        category: 'dairy',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Eggs',
        calories: 155,
        protein: 13,
        carbs: 1.1,
        fats: 11,
        category: 'protein',
      },
    }),
    // Grains
    prisma.ingredient.create({
      data: {
        name: 'Brown Rice',
        calories: 112,
        protein: 2.6,
        carbs: 24,
        fats: 0.9,
        category: 'grains',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Quinoa',
        calories: 120,
        protein: 4.4,
        carbs: 21,
        fats: 1.9,
        category: 'grains',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Oats',
        calories: 389,
        protein: 16.9,
        carbs: 66.3,
        fats: 6.9,
        category: 'grains',
      },
    }),
    // Produce
    prisma.ingredient.create({
      data: {
        name: 'Broccoli',
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fats: 0.4,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Spinach',
        calories: 23,
        protein: 2.9,
        carbs: 3.6,
        fats: 0.4,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Tomatoes',
        calories: 18,
        protein: 0.9,
        carbs: 3.9,
        fats: 0.2,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Avocado',
        calories: 160,
        protein: 2,
        carbs: 8.5,
        fats: 14.7,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Banana',
        calories: 89,
        protein: 1.1,
        carbs: 23,
        fats: 0.3,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Blueberries',
        calories: 57,
        protein: 0.7,
        carbs: 14,
        fats: 0.3,
        category: 'produce',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Strawberries',
        calories: 32,
        protein: 0.7,
        carbs: 7.7,
        fats: 0.3,
        category: 'produce',
      },
    }),
    // Pantry
    prisma.ingredient.create({
      data: {
        name: 'Almonds',
        calories: 579,
        protein: 21,
        carbs: 22,
        fats: 50,
        category: 'pantry',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Olive Oil',
        calories: 884,
        protein: 0,
        carbs: 0,
        fats: 100,
        category: 'pantry',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Honey',
        calories: 304,
        protein: 0.3,
        carbs: 82,
        fats: 0,
        category: 'pantry',
      },
    }),
    prisma.ingredient.create({
      data: {
        name: 'Chickpeas',
        calories: 164,
        protein: 8.9,
        carbs: 27,
        fats: 2.6,
        category: 'pantry',
      },
    }),
  ]);

  console.log(`Created ${ingredients.length} ingredients`);

  // Create recipes
  console.log('Creating recipes...');
  
  // Recipe 1: Greek Yogurt Parfait
  const recipe1 = await prisma.recipe.create({
    data: {
      name: 'Greek Yogurt Parfait with Berries',
      description: 'A healthy breakfast with protein and antioxidants',
      mealType: 'breakfast',
      prepTime: 10,
      servings: 1,
      calories: 350,
      protein: 20,
      carbs: 45,
      fats: 8,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe1.id, ingredientId: ingredients[2].id, quantity: 200 }, // Greek Yogurt
      { recipeId: recipe1.id, ingredientId: ingredients[12].id, quantity: 50 }, // Blueberries
      { recipeId: recipe1.id, ingredientId: ingredients[13].id, quantity: 50 }, // Strawberries
      { recipeId: recipe1.id, ingredientId: ingredients[6].id, quantity: 30 }, // Oats
      { recipeId: recipe1.id, ingredientId: ingredients[16].id, quantity: 10 }, // Honey
    ],
  });

  // Recipe 2: Grilled Chicken Salad
  const recipe2 = await prisma.recipe.create({
    data: {
      name: 'Mediterranean Grilled Chicken Salad',
      description: 'Fresh and filling salad with lean protein',
      mealType: 'lunch',
      prepTime: 20,
      servings: 2,
      calories: 420,
      protein: 35,
      carbs: 28,
      fats: 18,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe2.id, ingredientId: ingredients[0].id, quantity: 150 }, // Chicken
      { recipeId: recipe2.id, ingredientId: ingredients[8].id, quantity: 100 }, // Spinach
      { recipeId: recipe2.id, ingredientId: ingredients[9].id, quantity: 100 }, // Tomatoes
      { recipeId: recipe2.id, ingredientId: ingredients[15].id, quantity: 10 }, // Olive Oil
    ],
  });

  // Recipe 3: Quinoa Buddha Bowl
  const recipe3 = await prisma.recipe.create({
    data: {
      name: 'Quinoa Buddha Bowl',
      description: 'Colorful and nutritious vegetarian bowl',
      mealType: 'lunch',
      prepTime: 25,
      servings: 2,
      calories: 380,
      protein: 15,
      carbs: 52,
      fats: 14,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe3.id, ingredientId: ingredients[5].id, quantity: 150 }, // Quinoa
      { recipeId: recipe3.id, ingredientId: ingredients[17].id, quantity: 100 }, // Chickpeas
      { recipeId: recipe3.id, ingredientId: ingredients[10].id, quantity: 50 }, // Avocado
      { recipeId: recipe3.id, ingredientId: ingredients[7].id, quantity: 100 }, // Broccoli
    ],
  });

  // Recipe 4: Grilled Salmon
  const recipe4 = await prisma.recipe.create({
    data: {
      name: 'Grilled Salmon with Asparagus',
      description: 'Heart-healthy omega-3 rich dinner',
      mealType: 'dinner',
      prepTime: 30,
      servings: 2,
      calories: 480,
      protein: 40,
      carbs: 22,
      fats: 24,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe4.id, ingredientId: ingredients[1].id, quantity: 200 }, // Salmon
      { recipeId: recipe4.id, ingredientId: ingredients[7].id, quantity: 150 }, // Broccoli
      { recipeId: recipe4.id, ingredientId: ingredients[15].id, quantity: 10 }, // Olive Oil
    ],
  });

  // Recipe 5: Protein Energy Balls
  const recipe5 = await prisma.recipe.create({
    data: {
      name: 'Protein Energy Balls',
      description: 'Perfect post-workout snack',
      mealType: 'snack',
      prepTime: 15,
      servings: 4,
      calories: 150,
      protein: 8,
      carbs: 18,
      fats: 6,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe5.id, ingredientId: ingredients[6].id, quantity: 50 }, // Oats
      { recipeId: recipe5.id, ingredientId: ingredients[14].id, quantity: 30 }, // Almonds
      { recipeId: recipe5.id, ingredientId: ingredients[16].id, quantity: 20 }, // Honey
    ],
  });

  // Recipe 6: Avocado Toast
  const recipe6 = await prisma.recipe.create({
    data: {
      name: 'Avocado Toast with Eggs',
      description: 'Quick and nutritious breakfast',
      mealType: 'breakfast',
      prepTime: 12,
      servings: 1,
      calories: 320,
      protein: 18,
      carbs: 28,
      fats: 16,
    },
  });

  await prisma.recipeIngredient.createMany({
    data: [
      { recipeId: recipe6.id, ingredientId: ingredients[3].id, quantity: 100 }, // Eggs
      { recipeId: recipe6.id, ingredientId: ingredients[10].id, quantity: 50 }, // Avocado
    ],
  });

  console.log('Created 6 recipes with ingredients');

  // Create demo user
  console.log('Creating demo user...');
  const hashedPassword = await bcrypt.hash('demo123', 10);
  
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@nutriguide.com',
      name: 'John Doe',
      passwordHash: hashedPassword,
      profile: {
        create: {
          age: 28,
          gender: 'male',
          height: 175,
          weight: 75,
          activityLevel: 'moderate',
          goal: 'maintain',
        },
      },
      habits: {
        createMany: {
          data: [
            { name: 'Water Intake', icon: 'water', goal: 8, unit: 'glasses' },
            { name: 'Daily Steps', icon: 'steps', goal: 10000, unit: 'steps' },
            { name: 'Sleep Hours', icon: 'sleep', goal: 8, unit: 'hours' },
            { name: 'Workout', icon: 'custom', goal: 1, unit: 'session' },
          ],
        },
      },
    },
  });

  console.log('Demo user created:', demoUser.email);
  console.log('Password: demo123');

  console.log('Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
