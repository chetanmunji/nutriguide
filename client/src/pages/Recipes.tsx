import { useState } from "react";
import Navbar from "@/components/Navbar";
import MealCard from "@/components/MealCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import breakfastImage from "@assets/generated_images/Healthy_breakfast_bowl_hero_4bc0116a.png";
import lunchImage from "@assets/generated_images/Grilled_chicken_salad_4a1b6b43.png";
import buddhaImage from "@assets/generated_images/Quinoa_Buddha_bowl_9cd023a1.png";
import salmonImage from "@assets/generated_images/Grilled_salmon_dinner_2160d973.png";
import snackImage from "@assets/generated_images/Healthy_snack_mix_1c2e1d95.png";

export default function Recipes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mealTypeFilter, setMealTypeFilter] = useState("all");

  // TODO: remove mock functionality
  const recipes = [
    {
      id: 1,
      title: "Greek Yogurt Parfait with Berries",
      image: breakfastImage,
      calories: 350,
      protein: 20,
      carbs: 45,
      fats: 8,
      prepTime: "10 min",
      servings: 1,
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
      prepTime: "20 min",
      servings: 2,
      mealType: "Lunch",
    },
    {
      id: 3,
      title: "Quinoa Buddha Bowl",
      image: buddhaImage,
      calories: 380,
      protein: 15,
      carbs: 52,
      fats: 14,
      prepTime: "25 min",
      servings: 2,
      mealType: "Lunch",
    },
    {
      id: 4,
      title: "Grilled Salmon with Asparagus",
      image: salmonImage,
      calories: 480,
      protein: 40,
      carbs: 22,
      fats: 24,
      prepTime: "30 min",
      servings: 2,
      mealType: "Dinner",
    },
    {
      id: 5,
      title: "Protein Energy Balls",
      image: snackImage,
      calories: 150,
      protein: 8,
      carbs: 18,
      fats: 6,
      prepTime: "15 min",
      servings: 4,
      mealType: "Snack",
    },
    {
      id: 6,
      title: "Avocado Toast with Eggs",
      image: breakfastImage,
      calories: 320,
      protein: 18,
      carbs: 28,
      fats: 16,
      prepTime: "12 min",
      servings: 1,
      mealType: "Breakfast",
    },
  ];

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMealType = mealTypeFilter === "all" || recipe.mealType.toLowerCase() === mealTypeFilter;
    return matchesSearch && matchesMealType;
  });

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Recipe Browser</h1>
          <p className="text-muted-foreground">
            Discover healthy recipes tailored to your nutritional goals
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-recipes"
            />
          </div>
          <Select value={mealTypeFilter} onValueChange={setMealTypeFilter}>
            <SelectTrigger className="w-full md:w-48" data-testid="select-meal-type">
              <SelectValue placeholder="Meal Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Meals</SelectItem>
              <SelectItem value="breakfast">Breakfast</SelectItem>
              <SelectItem value="lunch">Lunch</SelectItem>
              <SelectItem value="dinner">Dinner</SelectItem>
              <SelectItem value="snack">Snack</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <MealCard
              key={recipe.id}
              {...recipe}
              onSelect={() => console.log(`Selected recipe: ${recipe.title}`)}
            />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No recipes found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
