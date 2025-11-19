import HabitCard from '../HabitCard'

export default function HabitCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <HabitCard title="Water Intake" icon="water" current={6} goal={8} unit="glasses" streak={7} />
      <HabitCard title="Daily Steps" icon="steps" current={8500} goal={10000} unit="steps" streak={12} />
      <HabitCard title="Sleep Hours" icon="sleep" current={7} goal={8} unit="hours" streak={5} />
      <HabitCard title="Workout" icon="custom" current={1} goal={1} unit="session" streak={3} />
    </div>
  )
}
