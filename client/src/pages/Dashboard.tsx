import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import CalorieProgressRing from "@/components/CalorieProgressRing";
import MealCard from "@/components/MealCard";
import HabitCard from "@/components/HabitCard";
import { Calendar, RefreshCw, Plus } from "lucide-react";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Healthy_breakfast_bowl_hero_4bc0116a.png";
import breakfastImage from "@assets/generated_images/Healthy_breakfast_bowl_hero_4bc0116a.png";
import lunchImage from "@assets/generated_images/Grilled_chicken_salad_4a1b6b43.png";
import dinnerImage from "@assets/generated_images/Grilled_salmon_dinner_2160d973.png";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  // TODO: remove mock functionality
  const todaysMeals = [
    {
      id: 1,
      title: "Greek Yogurt Parfait with Berries",
      image: breakfastImage,
      calories: 350,
      protein: 20,
      carbs: 45,
      fats: 8,
      mealType: "Breakfast",
    },
    {
      id: 2,
      title: "Mediterranean Grilled Chicken Salad",
      image: lunchImage,
      calories: 420,
      protein: 35,
      carbs: 28,
      fats: 18,
      mealType: "Lunch",
    },
    {
      id: 3,
      title: "Grilled Salmon with Asparagus",
      image: dinnerImage,
      calories: 480,
      protein: 40,
      carbs: 22,
      fats: 24,
      mealType: "Dinner",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-56 md:h-64 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col justify-center text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Good Morning, John!</h1>
              <div className="flex items-center gap-2 text-white/90">
                <Calendar className="w-4 h-4" />
                <span>Tuesday, November 19, 2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Today's Progress */}
          <div className="lg:col-span-1 space-y-6">
            <CalorieProgressRing consumed={1250} target={2000} protein={95} proteinTarget={120} />
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  className="w-full gap-2 justify-start"
                  variant="secondary"
                  onClick={() => setLocation("/log")}
                  data-testid="button-log-food"
                >
                  <Plus className="w-4 h-4" />
                  Log Food
                </Button>
                <Button
                  className="w-full gap-2 justify-start"
                  variant="secondary"
                  onClick={() => setLocation("/recipes")}
                  data-testid="button-browse-recipes"
                >
                  <RefreshCw className="w-4 h-4" />
                  Browse Recipes
                </Button>
                <Button
                  className="w-full gap-2 justify-start"
                  variant="secondary"
                  onClick={() => console.log("Generate new meal plan")}
                  data-testid="button-generate-plan"
                >
                  <RefreshCw className="w-4 h-4" />
                  Generate New Plan
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Today's Meals */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Today's Meal Plan</h2>
            <div className="space-y-4">
              {todaysMeals.map((meal) => (
                <MealCard key={meal.id} {...meal} />
              ))}
            </div>
          </div>

          {/* Right Column - Habits */}
          <div className="lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Daily Habits</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/habits")}
                data-testid="button-view-all-habits"
              >
                View All
              </Button>
            </div>
            <div className="space-y-4">
              <HabitCard title="Water Intake" icon="water" current={6} goal={8} unit="glasses" streak={7} />
              <HabitCard title="Daily Steps" icon="steps" current={8500} goal={10000} unit="steps" streak={12} />
              <HabitCard title="Sleep Hours" icon="sleep" current={7} goal={8} unit="hours" streak={5} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
