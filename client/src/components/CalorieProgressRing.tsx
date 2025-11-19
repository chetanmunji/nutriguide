import { Card } from "@/components/ui/card";

interface CalorieProgressRingProps {
  consumed: number;
  target: number;
  protein: number;
  proteinTarget: number;
}

export default function CalorieProgressRing({
  consumed,
  target,
  protein,
  proteinTarget,
}: CalorieProgressRingProps) {
  const percentage = Math.min((consumed / target) * 100, 100);
  const remaining = Math.max(target - consumed, 0);
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Card className="p-6 flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="70"
            stroke="hsl(var(--muted))"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="96"
            cy="96"
            r="70"
            stroke="hsl(var(--primary))"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-3xl font-bold" data-testid="text-consumed-calories">{consumed}</div>
          <div className="text-sm text-muted-foreground">of {target} cal</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-6 w-full">
        <div className="text-center">
          <div className="text-xl font-bold text-primary" data-testid="text-consumed">{consumed}</div>
          <div className="text-xs text-muted-foreground">Consumed</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold" data-testid="text-remaining">{remaining}</div>
          <div className="text-xs text-muted-foreground">Remaining</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-chart-2" data-testid="text-protein">{protein}g</div>
          <div className="text-xs text-muted-foreground">of {proteinTarget}g protein</div>
        </div>
      </div>
    </Card>
  );
}
