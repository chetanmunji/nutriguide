# NutriGuide - Personal Nutrition & Meal Planning Assistant

A full-stack nutrition and meal planning application with intelligent calorie calculation, recipe recommendations, food logging, and habit tracking.

## 🎯 Features

- **JWT Authentication** - Secure register/login with bcrypt password hashing and refresh tokens
- **User Profile Management** - Personalized recommendations based on age, height, weight, activity level, and fitness goals
- **Intelligent Meal Planning** - Mifflin-St Jeor BMR calculation with activity multipliers and goal-based adjustments
- **Recipe Browser** - Search and filter 6+ seeded recipes with detailed nutritional information
- **Food Logging** - Track daily meals with real-time nutrition summaries
- **Habit Tracking** - Monitor water intake, steps, sleep, and custom habits with streak counting
- **Grocery List Generator** - Automatic weekly shopping lists based on meal plans
- **Nutrition Analyzer** - Calculate macros from ingredient lists

## 🛠 Tech Stack

### Backend
- **Node.js 18+** with TypeScript
- **Express.js** - Web framework
- **Prisma ORM** - Type-safe database client
- **PostgreSQL** - Relational database
- **JWT** (jsonwebtoken) - Authentication tokens
- **bcrypt** - Password hashing
- **Zod** - Schema validation

### Frontend
- **React 18** with TypeScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** (wouter) - Client-side routing
- **React Query** (TanStack Query) - Server state management
- **Shadcn UI** - Component library

### Database
- **PostgreSQL 15** via Docker
- **pgAdmin 4** for database management

## 📋 Prerequisites

- **Node.js** 18 or higher
- **npm** or **yarn**
- **Docker** and **Docker Compose** (for local database)

## 🚀 Getting Started

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd nutriguide
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your settings (or use the defaults for local development):

```env
DATABASE_URL="postgresql://nutriguide:nutriguide123@localhost:5432/nutriguide"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
NODE_ENV="development"
PORT=5000
SESSION_SECRET="your-super-secret-session-key-change-this"
```

**⚠️ IMPORTANT:** Change all secret keys in production!

### 3. Start PostgreSQL with Docker

```bash
docker compose up -d
```

This starts:
- **PostgreSQL** on port `5432`
- **pgAdmin** on port `5050`

Access pgAdmin at `http://localhost:5050`:
- Email: `admin@nutriguide.com`
- Password: `admin123`

### 4. Run Database Migrations

```bash
npx prisma migrate dev
```

This creates all necessary database tables.

### 5. Seed the Database

```bash
npx prisma db seed
```

This populates the database with:
- 18 sample ingredients (chicken, salmon, quinoa, vegetables, etc.)
- 6 sample recipes (breakfast, lunch, dinner, snacks)
- Demo user account:
  - Email: `demo@nutriguide.com`
  - Password: `demo123`

### 6. Start the Application

```bash
npm run dev
```

The application runs on:
- **Frontend:** `http://localhost:5000`
- **Backend API:** `http://localhost:5000/api`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "demo@nutriguide.com",
  "password": "demo123"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "demo@nutriguide.com",
    "name": "John Doe"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Refresh token is set as HTTP-only cookie.

#### Refresh Access Token
```http
POST /api/auth/refresh
Cookie: refreshToken=...
```

#### Logout
```http
POST /api/auth/logout
Cookie: refreshToken=...
```

### Profile Endpoints

#### Get User Profile
```http
GET /api/profile
Authorization: Bearer <access_token>
```

#### Update Profile
```http
PUT /api/profile
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "age": 28,
  "gender": "male",
  "height": 175,
  "weight": 75,
  "activityLevel": "moderate",
  "goal": "maintain"
}
```

**Activity Levels:** `sedentary`, `light`, `moderate`, `active`, `very_active`  
**Goals:** `lose`, `maintain`, `gain`

### Meal Planning Endpoints

#### Generate Meal Plan
```http
POST /api/meals/generate
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "date": "2025-11-19T00:00:00Z"  // Optional, defaults to today
}
```

**Response includes:**
- Target calories (calculated from BMR + activity + goal)
- Protein target (1.2-1.8g per kg bodyweight)
- Meal plan items with recipes matched to calorie targets (±10% tolerance)
- Meal distribution: 30% breakfast, 35% lunch, 25% dinner, 10% snack

#### Get Today's Meal Plan
```http
GET /api/meals/today
Authorization: Bearer <access_token>
```

### Recipe Endpoints

#### Get All Recipes
```http
GET /api/recipes
GET /api/recipes?mealType=breakfast
```

#### Get Recipe by ID
```http
GET /api/recipes/:id
```

### Food Logging Endpoints

#### Log Food
```http
POST /api/food/log
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "date": "2025-11-19T12:00:00Z",
  "mealType": "lunch",
  "foodName": "Grilled Chicken Salad",
  "calories": 420,
  "protein": 35,
  "carbs": 28,
  "fats": 18,
  "quantity": 1
}
```

#### Get Food Logs
```http
GET /api/food/logs?date=2025-11-19
Authorization: Bearer <access_token>
```

#### Get Nutrition Summary
```http
GET /api/food/summary?date=2025-11-19
Authorization: Bearer <access_token>
```

#### Delete Food Log
```http
DELETE /api/food/log/:id
Authorization: Bearer <access_token>
```

#### Analyze Nutrition
```http
POST /api/food/analyze
Content-Type: application/json

{
  "ingredients": [
    { "name": "Chicken Breast", "quantity": 150 },
    { "name": "Brown Rice", "quantity": 100 }
  ]
}
```

### Grocery List Endpoints

#### Get Weekly Grocery List
```http
GET /api/grocery/list
Authorization: Bearer <access_token>
```

Returns categorized ingredients for the next 7 days.

#### Get Custom Date Range Grocery List
```http
GET /api/grocery/list/custom?startDate=2025-11-19&endDate=2025-11-26
Authorization: Bearer <access_token>
```

### Habit Tracking Endpoints

#### Get All Habits with Progress
```http
GET /api/habits
Authorization: Bearer <access_token>
```

#### Get Specific Habit
```http
GET /api/habits/:id
Authorization: Bearer <access_token>
```

#### Create Habit
```http
POST /api/habits
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Water Intake",
  "icon": "water",
  "goal": 8,
  "unit": "glasses"
}
```

#### Track Habit
```http
POST /api/habits/:id/track
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "date": "2025-11-19T00:00:00Z",
  "value": 6,
  "completed": false
}
```

#### Delete Habit
```http
DELETE /api/habits/:id
Authorization: Bearer <access_token>
```

## 🧪 Meal Planning Algorithm

### 1. BMR Calculation (Mifflin-St Jeor)
```
Men: BMR = 10W + 6.25H - 5A + 5
Women: BMR = 10W + 6.25H - 5A - 161
```
Where: W = weight (kg), H = height (cm), A = age (years)

### 2. Activity Multipliers
- **Sedentary:** 1.2 (little/no exercise)
- **Light:** 1.375 (exercise 1-3 times/week)
- **Moderate:** 1.55 (exercise 4-5 times/week)
- **Active:** 1.725 (exercise 6-7 times/week)
- **Very Active:** 1.9 (physical job or 2x daily training)

### 3. Goal Adjustments
- **Lose weight:** -500 cal/day (1 lb/week loss)
- **Maintain weight:** 0 cal
- **Gain weight:** +300 cal/day (lean bulk)

### 4. Protein Target
- **Lose:** 1.8g per kg (preserve muscle)
- **Maintain:** 1.5g per kg
- **Gain:** 1.6g per kg (muscle building)

### 5. Meal Distribution
- **Breakfast:** 30%
- **Lunch:** 35%
- **Dinner:** 25%
- **Snack:** 10%

### 6. Recipe Matching
Recipes are matched with ±10% calorie tolerance from target.

## 🗄️ Database Schema

### Users Table
- Stores authentication data (email, passwordHash)
- One-to-one relationship with profiles
- One-to-many with meal plans, food logs, habits

### Profiles Table
- User demographics (age, gender, height, weight)
- Activity level and fitness goals
- Used for calorie calculations

### Ingredients Table
- Nutrition data per 100g
- Categorized (produce, protein, grains, dairy, pantry)

### Recipes Table
- Name, description, meal type, prep time
- Total nutrition (calories, protein, carbs, fats)
- Many-to-many with ingredients via recipe_ingredients

### Meal Plans Table
- User's daily meal plan
- Target calories for the day
- One-to-many with meal plan items

### Food Logs Table
- User's food consumption tracking
- Organized by date and meal type

### Habits Table
- Custom habit tracking (water, steps, sleep, etc.)
- Goal values and units
- One-to-many with habit tracking records

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name migration_name

# Seed database
npx prisma db seed

# Open Prisma Studio (database GUI)
npx prisma studio

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
nutriguide/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components (Dashboard, Recipes, etc.)
│   │   ├── lib/           # Utilities and configurations
│   │   └── App.tsx        # Main app component with routing
│   └── index.html
├── server/                 # Backend Express application
│   ├── middleware/        # Authentication middleware
│   ├── services/          # Business logic services
│   │   ├── auth.service.ts
│   │   ├── profile.service.ts
│   │   ├── meal.service.ts
│   │   ├── nutrition.service.ts
│   │   ├── food-log.service.ts
│   │   ├── habit.service.ts
│   │   └── grocery.service.ts
│   ├── utils/             # JWT utilities
│   ├── routes.ts          # API route definitions
│   ├── prisma.ts          # Prisma client instance
│   └── index.ts           # Server entry point
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed.ts            # Database seeding script
│   └── migrations/        # Database migrations
├── shared/
│   └── schema.ts          # Shared types and Zod schemas
├── docker-compose.yml     # PostgreSQL and pgAdmin setup
├── .env.example           # Environment variables template
└── package.json
```

## 🔐 Security Features

- **Password Hashing:** bcrypt with 10 salt rounds
- **JWT Tokens:** Separate access (15min) and refresh (7 days) tokens
- **HTTP-only Cookies:** Refresh tokens stored securely
- **Input Validation:** Zod schemas for all API requests
- **Protected Routes:** Authentication middleware for sensitive endpoints

## 🎨 Frontend Features

- **Responsive Design:** Mobile-first with Tailwind CSS
- **Dark Mode Support:** Theme toggle throughout the app
- **Real-time Updates:** React Query for optimistic UI updates
- **Progress Tracking:** Visual calorie rings and habit streaks
- **Interactive Forms:** Multi-step profile setup with validation

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker ps

# Restart containers
docker compose restart

# View logs
docker compose logs postgres
```

### Migration Errors
```bash
# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# Re-run seed
npx prisma db seed
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=3000
```

## 📝 License

MIT License - feel free to use this project for learning and development.

## 👥 Contributing

This is a demonstration project. For real-world use, consider:
- Adding unit and integration tests
- Implementing rate limiting
- Adding email verification
- Supporting multiple languages
- Adding food database API integration (e.g., USDA FoodData Central)
- Implementing meal plan sharing

## 🙏 Acknowledgments

- Mifflin-St Jeor equation for BMR calculation
- Shadcn UI for beautiful components
- Prisma for excellent TypeScript ORM
- React Query for powerful data synchronization

---

**Demo Credentials:**
- Email: `demo@nutriguide.com`
- Password: `demo123`

Enjoy building a healthier lifestyle with NutriGuide! 🥗💪
