import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Flame } from "lucide-react";

interface MealCardProps {
  title: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTime?: string;
  servings?: number;
  mealType?: string;
  onSelect?: () => void;
}

export default function MealCard({
  title,
  image,
  calories,
  protein,
  carbs,
  fats,
  prepTime,
  servings,
  mealType,
  onSelect,
}: MealCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-meal-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="relative aspect-video overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {mealType && (
          <Badge className="absolute top-2 right-2" data-testid="badge-meal-type">
            {mealType}
          </Badge>
        )}
        <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm font-semibold">
          {calories} cal
        </div>
      </div>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg" data-testid="text-meal-title">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex gap-4 text-sm text-muted-foreground">
          {prepTime && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{prepTime}</span>
            </div>
          )}
          {servings && (
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{servings}</span>
            </div>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="text-center">
            <div className="text-sm font-semibold" data-testid="text-protein">{protein}g</div>
            <div className="text-xs text-muted-foreground">Protein</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold" data-testid="text-carbs">{carbs}g</div>
            <div className="text-xs text-muted-foreground">Carbs</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold" data-testid="text-fats">{fats}g</div>
            <div className="text-xs text-muted-foreground">Fats</div>
          </div>
        </div>
      </CardContent>
      {onSelect && (
        <CardFooter>
          <Button onClick={onSelect} className="w-full" data-testid="button-select-meal">
            Select Meal
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
