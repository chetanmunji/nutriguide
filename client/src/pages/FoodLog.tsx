import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Minus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FoodItem {
  id: number;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  servingSize: string;
}

interface SelectedFood extends FoodItem {
  quantity: number;
}

export default function FoodLog() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFoods, setSelectedFoods] = useState<SelectedFood[]>([]);

  // TODO: remove mock functionality
  const recentFoods: FoodItem[] = [
    { id: 1, name: "Grilled Chicken Breast", calories: 165, protein: 31, carbs: 0, fats: 3.6, servingSize: "100g" },
    { id: 2, name: "Brown Rice", calories: 112, protein: 2.6, carbs: 24, fats: 0.9, servingSize: "100g" },
    { id: 3, name: "Broccoli", calories: 34, protein: 2.8, carbs: 7, fats: 0.4, servingSize: "100g" },
    { id: 4, name: "Greek Yogurt", calories: 59, protein: 10, carbs: 3.6, fats: 0.4, servingSize: "100g" },
    { id: 5, name: "Banana", calories: 89, protein: 1.1, carbs: 23, fats: 0.3, servingSize: "1 medium" },
    { id: 6, name: "Almonds", calories: 579, protein: 21, carbs: 22, fats: 50, servingSize: "100g" },
  ];

  const filteredFoods = recentFoods.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addFood = (food: FoodItem) => {
    const existing = selectedFoods.find((f) => f.id === food.id);
    if (existing) {
      setSelectedFoods(
        selectedFoods.map((f) =>
          f.id === food.id ? { ...f, quantity: f.quantity + 1 } : f
        )
      );
    } else {
      setSelectedFoods([...selectedFoods, { ...food, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, delta: number) => {
    setSelectedFoods(
      selectedFoods
        .map((f) => (f.id === id ? { ...f, quantity: f.quantity + delta } : f))
        .filter((f) => f.quantity > 0)
    );
  };

  const removeFood = (id: number) => {
    setSelectedFoods(selectedFoods.filter((f) => f.id !== id));
  };

  const totalNutrition = selectedFoods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.calories * food.quantity,
      protein: acc.protein + food.protein * food.quantity,
      carbs: acc.carbs + food.carbs * food.quantity,
      fats: acc.fats + food.fats * food.quantity,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const handleLogMeal = () => {
    console.log("Logging meal:", selectedFoods);
    toast({
      title: "Meal Logged",
      description: `Added ${Math.round(totalNutrition.calories)} calories to your daily log.`,
    });
    setSelectedFoods([]);
  };

  return (
    <div className="min-h-screen bg-background pb-40 md:pb-20">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Log Food</h1>
          <p className="text-muted-foreground">Track your meals and snacks</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Search & Food List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search foods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-foods"
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Foods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {filteredFoods.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover-elevate"
                  >
                    <div className="flex-1">
                      <div className="font-medium" data-testid={`text-food-${food.id}`}>{food.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {food.calories} cal • {food.protein}g protein • {food.servingSize}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => addFood(food)}
                      data-testid={`button-add-food-${food.id}`}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Selected Foods Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Selected Items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedFoods.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No items selected</p>
                ) : (
                  <>
                    <div className="space-y-3">
                      {selectedFoods.map((food) => (
                        <div key={food.id} className="border rounded-lg p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="font-medium text-sm">{food.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {Math.round(food.calories * food.quantity)} cal
                              </div>
                            </div>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={() => removeFood(food.id)}
                              data-testid={`button-remove-food-${food.id}`}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-7 w-7"
                                onClick={() => updateQuantity(food.id, -1)}
                                data-testid={`button-decrease-${food.id}`}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center" data-testid={`text-quantity-${food.id}`}>
                                {food.quantity}
                              </span>
                              <Button
                                size="icon"
                                variant="outline"
                                className="h-7 w-7"
                                onClick={() => updateQuantity(food.id, 1)}
                                data-testid={`button-increase-${food.id}`}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            <span className="text-xs text-muted-foreground">{food.servingSize}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Calories</span>
                        <span className="font-semibold" data-testid="text-total-calories">{Math.round(totalNutrition.calories)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Protein</span>
                        <span className="font-semibold" data-testid="text-total-protein">{Math.round(totalNutrition.protein)}g</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Carbs</span>
                        <span className="font-semibold" data-testid="text-total-carbs">{Math.round(totalNutrition.carbs)}g</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Fats</span>
                        <span className="font-semibold" data-testid="text-total-fats">{Math.round(totalNutrition.fats)}g</span>
                      </div>
                    </div>

                    <Button onClick={handleLogMeal} className="w-full" data-testid="button-log-meal">
                      Log Meal
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
