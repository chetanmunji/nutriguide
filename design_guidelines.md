# NutriGuide Design Guidelines

## Design Approach
**Hybrid Approach**: Combine Material Design's data-rich patterns with inspiration from MyFitnessPal, Noom, and Lose It. Prioritize clarity and efficiency while maintaining visual appeal through food imagery and progress visualization.

## Core Design Principles
1. **Data Clarity First**: Nutrition metrics and progress must be immediately scannable
2. **Motivational Design**: Visual progress indicators and achievement feedback
3. **Efficient Navigation**: Quick access to logging, meals, and tracking features

## Typography System
- **Primary Font**: Inter or Manrope (Google Fonts) - excellent for data readability
- **Display Font**: Same as primary for consistency
- **Hierarchy**:
  - Page Titles: text-3xl md:text-4xl font-bold
  - Section Headers: text-xl md:text-2xl font-semibold
  - Card Titles: text-lg font-medium
  - Body Text: text-base
  - Metrics/Numbers: text-2xl md:text-3xl font-bold (for calorie counts, stats)
  - Small Labels: text-sm text-gray-600

## Layout System
**Spacing Units**: Use Tailwind units of 3, 4, 6, 8, 12, 16 for consistent rhythm
- Container: max-w-7xl mx-auto px-4 md:px-6
- Section padding: py-8 md:py-12
- Card spacing: p-4 md:p-6
- Grid gaps: gap-4 md:gap-6

## Component Library

### Authentication Pages (Login/Register)
- Split layout: Left side (60%) with food imagery showcase, right side (40%) with form
- Form contained in max-w-md centered card
- Input fields: Full-width with clear labels above, rounded-lg borders
- Primary CTA button: Full-width, py-3, rounded-lg

### Dashboard (Primary Screen)
**Hero Section**: Compact banner (h-48 md:h-56) with gradient overlay
- Daily calorie progress ring/bar (prominent, centered)
- Quick stats row: Calories consumed | Remaining | Protein goal
- Date selector and greeting text

**Main Content Grid** (below hero):
- 3-column layout on desktop (lg:grid-cols-3), single column mobile
- Column 1: Today's Meal Plan (breakfast, lunch, dinner cards)
- Column 2: Quick Actions (Log Food, Browse Recipes, Generate Plan)
- Column 3: Habit Tracker widgets (water, steps, sleep - checkboxes/progress)

### Recipe Cards
- Card-based grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: aspect-video image on top, content below
- Content structure: Recipe name (font-semibold), calorie badge (top-right corner), prep time + servings icons, protein/carbs/fat row
- Hover state: Subtle lift (shadow-lg transition)

### Meal Recommendation Engine Results
- Timeline/vertical list layout (not grid)
- Each meal: Horizontal card with image (left, w-32 h-32 rounded-lg), details (right)
- Sticky total calories bar at top showing breakfast/lunch/dinner/snack distribution
- "Regenerate" and "Save Plan" buttons prominently placed

### Profile Setup Flow
- Multi-step form (progress indicator at top)
- Single column, max-w-2xl centered
- Input groups with clear sections: Personal Info, Activity Level, Goals
- Slider inputs for weight/height with visual feedback
- Radio button groups for activity level and goals (large, icon-enhanced)

### Food Logging Interface
- Search bar prominent at top (sticky)
- Recent foods list below search
- Selected items accumulate in floating bottom sheet showing running totals
- Portion size controls: Stepper buttons (+/- with clear quantity display)

### Nutrition Analyzer
- Two-column layout: Ingredient input (left), Results dashboard (right)
- Ingredient input: Textarea with "Add another" button flow
- Results: Large macro breakdown donut chart, detailed table below

### Grocery List
- Categorized accordion sections (Produce, Protein, Dairy, Pantry)
- Checkbox items with quantity + unit
- "Share List" and "Print" actions at top
- Optional aisle grouping toggle

### Habit Tracker
- Grid of habit cards: grid-cols-2 md:grid-cols-4
- Each card: Habit icon, progress ring, streak count, today's checkbox
- Weekly calendar heatmap below main grid

## Navigation Structure
**Top Navigation Bar**:
- Logo (left), horizontal menu (center): Dashboard | Recipes | Log Food | Habits
- Profile avatar + notifications (right)
- Mobile: Hamburger menu with slide-out drawer

**Mobile Bottom Tab Bar** (fixed):
- 5 tabs: Dashboard | Recipes | Log (center, elevated) | Habits | Profile

## Data Visualization Patterns
- **Progress Rings**: For calorie targets, macro splits (use SVG circles)
- **Bar Charts**: For weekly nutrition comparison
- **Heatmaps**: For habit tracking streaks
- **Badge System**: Color-coded achievement badges for streaks (7-day, 30-day, 90-day)

## Form Design Standards
- Label above input (text-sm font-medium mb-1)
- Input height: h-12 for touch-friendly targets
- Error messages: text-sm text-red-600 mt-1
- Success feedback: Green checkmark icon inline with input

## Card Design System
- Rounded corners: rounded-xl
- Shadows: shadow-sm default, shadow-md on hover
- Padding: p-4 md:p-6
- Borders: Optional subtle border-gray-200

## Images
**Hero Image**: Dashboard hero should feature vibrant, healthy food photography (bowl, salad, or meal prep scene) with gradient overlay for text readability

**Recipe Images**: 
- Required for all recipe cards
- Aspect ratio: 16:9 or 4:3
- Fallback: Colorful gradient placeholder with recipe icon

**Profile/Auth Pages**: 
- Large lifestyle imagery showing healthy eating, meal prep, or fitness activities
- Applied as background with overlay or split-screen layout

**Buttons on Images**: When placing CTAs over images, use backdrop-blur-sm bg-white/20 border border-white/30 for glass-morphism effect

## Responsive Behavior
- Mobile-first approach
- Breakpoints: md (768px), lg (1024px), xl (1280px)
- Dashboard switches from 3-column to single column stack on mobile
- Recipe grid: 1 column mobile → 2 tablet → 3 desktop
- Navigation: Top bar desktop → Bottom tabs mobile