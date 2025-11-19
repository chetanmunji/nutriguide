import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  // TODO: remove mock functionality
  const [formData, setFormData] = useState({
    name: "John Doe",
    age: 28,
    gender: "male",
    height: 175,
    weight: 75,
    activityLevel: "moderate",
    goal: "maintain",
  });

  const activityLevels = [
    { value: "sedentary", label: "Sedentary", description: "Little or no exercise" },
    { value: "light", label: "Light", description: "Exercise 1-3 times/week" },
    { value: "moderate", label: "Moderate", description: "Exercise 4-5 times/week" },
    { value: "active", label: "Active", description: "Exercise 6-7 times/week" },
    { value: "very_active", label: "Very Active", description: "Physical job or 2x daily training" },
  ];

  const goals = [
    { value: "lose", label: "Lose Weight", description: "Create a calorie deficit" },
    { value: "maintain", label: "Maintain Weight", description: "Stay at current weight" },
    { value: "gain", label: "Gain Weight", description: "Build muscle mass" },
  ];

  const handleSave = () => {
    console.log("Profile saved:", formData);
    toast({
      title: "Profile Updated",
      description: "Your nutrition profile has been saved successfully.",
    });
  };

  const progressPercentage = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Profile Setup</h1>
          <p className="text-muted-foreground">
            Help us personalize your nutrition recommendations
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Tell us about yourself</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  data-testid="input-name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    data-testid="input-age"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                    <SelectTrigger data-testid="select-gender">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Height: {formData.height} cm</Label>
                  <Slider
                    value={[formData.height]}
                    onValueChange={(value) => setFormData({ ...formData, height: value[0] })}
                    min={140}
                    max={220}
                    step={1}
                    data-testid="slider-height"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Weight: {formData.weight} kg</Label>
                  <Slider
                    value={[formData.weight]}
                    onValueChange={(value) => setFormData({ ...formData, weight: value[0] })}
                    min={40}
                    max={150}
                    step={1}
                    data-testid="slider-weight"
                  />
                </div>
              </div>
              <Button onClick={() => setStep(2)} className="w-full" data-testid="button-next-step">
                Continue
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Activity Level */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Activity Level</CardTitle>
              <CardDescription>How active are you typically?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={formData.activityLevel} onValueChange={(value) => setFormData({ ...formData, activityLevel: value })}>
                <div className="space-y-3">
                  {activityLevels.map((level) => (
                    <div
                      key={level.value}
                      className="flex items-start space-x-3 border rounded-lg p-4 hover-elevate"
                    >
                      <RadioGroupItem value={level.value} id={level.value} data-testid={`radio-${level.value}`} />
                      <div className="flex-1">
                        <Label htmlFor={level.value} className="font-semibold cursor-pointer">
                          {level.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{level.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1" data-testid="button-back">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1" data-testid="button-next-step">
                  Continue
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Goals */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Fitness Goal</CardTitle>
              <CardDescription>What's your primary goal?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={formData.goal} onValueChange={(value) => setFormData({ ...formData, goal: value })}>
                <div className="space-y-3">
                  {goals.map((goal) => (
                    <div
                      key={goal.value}
                      className="flex items-start space-x-3 border rounded-lg p-4 hover-elevate"
                    >
                      <RadioGroupItem value={goal.value} id={goal.value} data-testid={`radio-goal-${goal.value}`} />
                      <div className="flex-1">
                        <Label htmlFor={goal.value} className="font-semibold cursor-pointer">
                          {goal.label}
                        </Label>
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1" data-testid="button-back">
                  Back
                </Button>
                <Button onClick={handleSave} className="flex-1" data-testid="button-save-profile">
                  Save Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
