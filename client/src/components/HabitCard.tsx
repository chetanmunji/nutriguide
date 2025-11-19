import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Droplets, Footprints, Moon, Target } from "lucide-react";
import { useState } from "react";

interface HabitCardProps {
  title: string;
  icon: "water" | "steps" | "sleep" | "custom";
  current: number;
  goal: number;
  unit: string;
  streak?: number;
}

const iconMap = {
  water: Droplets,
  steps: Footprints,
  sleep: Moon,
  custom: Target,
};

export default function HabitCard({ title, icon, current, goal, unit, streak = 0 }: HabitCardProps) {
  const [isChecked, setIsChecked] = useState(false);
  const Icon = iconMap[icon];
  const percentage = Math.min((current / goal) * 100, 100);

  return (
    <Card className="hover-elevate" data-testid={`card-habit-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="w-4 h-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-2xl font-bold" data-testid="text-habit-current">
              {current}
              <span className="text-sm text-muted-foreground font-normal">/{goal}</span>
            </div>
            <div className="text-xs text-muted-foreground">{unit}</div>
          </div>
          <div className="relative w-16 h-16">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="hsl(var(--muted))"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="hsl(var(--primary))"
                strokeWidth="6"
                fill="none"
                strokeDasharray={2 * Math.PI * 28}
                strokeDashoffset={2 * Math.PI * 28 * (1 - percentage / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold">
              {Math.round(percentage)}%
            </div>
          </div>
        </div>
        {streak > 0 && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Streak</span>
            <span className="font-semibold text-chart-2" data-testid="text-streak">{streak} days 🔥</span>
          </div>
        )}
        <div className="flex items-center gap-2 mt-3">
          <Checkbox
            id={`habit-${title}`}
            checked={isChecked}
            onCheckedChange={(checked) => {
              setIsChecked(checked as boolean);
              console.log(`${title} marked as ${checked ? 'complete' : 'incomplete'}`);
            }}
            data-testid="checkbox-habit-complete"
          />
          <label
            htmlFor={`habit-${title}`}
            className="text-sm cursor-pointer select-none"
          >
            Mark complete
          </label>
        </div>
      </CardContent>
    </Card>
  );
}
