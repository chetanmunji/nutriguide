import Navbar from "@/components/Navbar";
import HabitCard from "@/components/HabitCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Habits() {
  // TODO: remove mock functionality
  const habits = [
    { id: 1, title: "Water Intake", icon: "water" as const, current: 6, goal: 8, unit: "glasses", streak: 7 },
    { id: 2, title: "Daily Steps", icon: "steps" as const, current: 8500, goal: 10000, unit: "steps", streak: 12 },
    { id: 3, title: "Sleep Hours", icon: "sleep" as const, current: 7, goal: 8, unit: "hours", streak: 5 },
    { id: 4, title: "Workout", icon: "custom" as const, current: 1, goal: 1, unit: "session", streak: 3 },
    { id: 5, title: "Meditation", icon: "custom" as const, current: 15, goal: 20, unit: "minutes", streak: 10 },
    { id: 6, title: "Vegetables", icon: "custom" as const, current: 4, goal: 5, unit: "servings", streak: 6 },
  ];

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  // TODO: remove mock functionality - simulate completion data
  const completionData = weekDays.map((_, index) => ({
    day: weekDays[index],
    completed: Math.random() > 0.3,
  }));

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Daily Habits</h1>
            <p className="text-muted-foreground">Track your healthy habits and build streaks</p>
          </div>
          <Button className="gap-2" data-testid="button-add-habit">
            <Plus className="w-4 h-4" />
            Add Habit
          </Button>
        </div>

        {/* Habit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {habits.map((habit) => (
            <HabitCard key={habit.id} {...habit} />
          ))}
        </div>

        {/* Weekly Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {completionData.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs text-muted-foreground mb-2">{day.day}</div>
                  <div
                    className={`aspect-square rounded-md ${
                      day.completed ? "bg-primary" : "bg-muted"
                    }`}
                    data-testid={`heatmap-${day.day.toLowerCase()}`}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
