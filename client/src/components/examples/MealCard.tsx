import MealCard from '../MealCard'
import mealImage from '@assets/generated_images/Grilled_chicken_salad_4a1b6b43.png'

export default function MealCardExample() {
  return (
    <MealCard
      title="Mediterranean Grilled Chicken Salad"
      image={mealImage}
      calories={420}
      protein={35}
      carbs={28}
      fats={18}
      prepTime="20 min"
      servings={2}
      mealType="Lunch"
      onSelect={() => console.log('Meal selected')}
    />
  )
}
