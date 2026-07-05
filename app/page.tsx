"use client";

import {
  Activity,
  Apple,
  ClipboardList,
  Download,
  Flame,
  Leaf,
  RefreshCw,
  Salad,
  Scale,
  Sparkles,
  Utensils
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  exportMarkdown,
  foods,
  groceryList,
  planMeals,
  recipes,
  totalNutrition,
  type CostLevel,
  type UserProfile
} from "@/lib/nutrition";

const allergyOptions = ["dairy", "gluten", "soy", "peanut", "tree-nut", "egg", "fish", "shellfish", "sesame"];
const dislikeOptions = ["paneer", "tofu", "oats", "egg", "chicken-breast", "rice", "banana", "chickpeas"];

const defaultProfile: UserProfile = {
  goal: "muscle-gain",
  dailyCalories: 2300,
  mealsPerDay: 4,
  dietType: "vegetarian",
  allergies: ["peanut"],
  cuisinePreference: "indian",
  budget: "medium",
  dislikedFoods: []
};

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function MacroBar({
  label,
  value,
  target,
  color
}: {
  label: string;
  value: number;
  target: number;
  color: string;
}) {
  const width = Math.min(100, Math.round((value / target) * 100));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-white/75">
        <span>{label}</span>
        <span className="font-medium text-white">{value} / {target}g</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="glass-input h-11 w-full rounded-xl px-3 text-sm text-white [&_option]:bg-white [&_option]:text-zinc-950"
      >
        {children}
      </select>
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">{label}</span>
      <input
        type="number"
        min={900}
        max={4500}
        step={50}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="glass-input h-11 w-full rounded-xl px-3 text-sm text-white"
      />
    </label>
  );
}

export default function Home() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [swaps, setSwaps] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const meals = useMemo(() => planMeals(profile, swaps), [profile, swaps]);
  const totals = useMemo(() => totalNutrition(meals), [meals]);
  const groceries = useMemo(() => groceryList(meals), [meals]);
  const calorieDelta = totals.calories - profile.dailyCalories;
  const targetProtein = profile.goal === "muscle-gain" ? 120 : profile.goal === "weight-loss" ? 95 : 105;
  const targetCarbs = Math.round((profile.dailyCalories * 0.48) / 4);
  const targetFat = Math.round((profile.dailyCalories * 0.27) / 9);

  const copyPlan = async () => {
    await navigator.clipboard.writeText(exportMarkdown(profile, meals));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1300);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a12] bg-aurora-radial px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <nav className="mx-auto mb-5 flex max-w-7xl items-center justify-between rounded-2xl bg-black/20 px-4 py-3 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-300/35 to-lime-300/30 shadow-neon-cyan">
            <Salad className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-semibold">NutriGlass Agent</p>
            <p className="text-xs text-white/45">{foods.length} foods • {recipes.length} recipes • offline planner</p>
          </div>
        </div>
        <button onClick={copyPlan} className="glass-button flex items-center gap-2 text-sm">
          <Download className="h-4 w-4" />
          {copied ? "Copied" : "Export"}
        </button>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[390px_1fr]">
        <aside className="glass-card p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-cyan-200/70">Profile Agent</p>
              <h1 className="mt-1 text-2xl font-semibold">Personalize the plan</h1>
            </div>
            <Sparkles className="h-5 w-5 text-lime-200" />
          </div>

          <div className="grid gap-4">
            <SelectField
              label="Goal"
              value={profile.goal}
              onChange={(goal) => setProfile({ ...profile, goal: goal as UserProfile["goal"] })}
            >
              <option value="weight-loss">Weight loss</option>
              <option value="maintenance">Maintenance</option>
              <option value="muscle-gain">Muscle gain</option>
            </SelectField>

            <NumberField
              label="Daily calories"
              value={profile.dailyCalories}
              onChange={(dailyCalories) => setProfile({ ...profile, dailyCalories })}
            />

            <div className="grid grid-cols-2 gap-3">
              <SelectField
                label="Meals"
                value={profile.mealsPerDay}
                onChange={(mealsPerDay) => setProfile({ ...profile, mealsPerDay: Number(mealsPerDay) })}
              >
                <option value={3}>3 meals</option>
                <option value={4}>4 meals</option>
              </SelectField>

              <SelectField
                label="Budget"
                value={profile.budget}
                onChange={(budget) => setProfile({ ...profile, budget: budget as CostLevel })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </SelectField>
            </div>

            <SelectField
              label="Diet"
              value={profile.dietType}
              onChange={(dietType) => setProfile({ ...profile, dietType: dietType as UserProfile["dietType"] })}
            >
              <option value="balanced">Balanced</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="high-protein">High protein</option>
            </SelectField>

            <SelectField
              label="Cuisine"
              value={profile.cuisinePreference}
              onChange={(cuisinePreference) =>
                setProfile({ ...profile, cuisinePreference: cuisinePreference as UserProfile["cuisinePreference"] })
              }
            >
              <option value="any">Any</option>
              <option value="indian">Indian</option>
              <option value="mediterranean">Mediterranean</option>
              <option value="global">Global</option>
            </SelectField>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">Allergens</p>
              <div className="flex flex-wrap gap-2">
                {allergyOptions.map((allergy) => (
                  <button
                    key={allergy}
                    onClick={() => setProfile({ ...profile, allergies: toggleValue(profile.allergies, allergy) })}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      profile.allergies.includes(allergy)
                        ? "border-coral-200/50 bg-rose-400/25 text-white"
                        : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {allergy}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">Disliked foods</p>
              <div className="flex flex-wrap gap-2">
                {dislikeOptions.map((foodId) => {
                  const label = foods.find((food) => food.id === foodId)?.name ?? foodId;
                  return (
                    <button
                      key={foodId}
                      onClick={() =>
                        setProfile({ ...profile, dislikedFoods: toggleValue(profile.dislikedFoods, foodId) })
                      }
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        profile.dislikedFoods.includes(foodId)
                          ? "border-cyan-200/50 bg-cyan-400/25 text-white"
                          : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        <div className="grid gap-5">
          <section className="grid gap-5 xl:grid-cols-[1fr_330px]">
            <div className="glass-card overflow-hidden p-5">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-lime-200/70">Meal Selection Agent</p>
                  <h2 className="mt-1 text-2xl font-semibold">Today&apos;s optimized plan</h2>
                </div>
                <div className="rounded-full bg-black/20 px-3 py-2 text-sm text-white/75 backdrop-blur-md border border-white/10">
                  {calorieDelta > 0 ? "+" : ""}
                  {calorieDelta} kcal vs target
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {meals.map((meal, index) => {
                  const key = `${meal.slot}-${index}`;
                  return (
                    <article key={`${meal.recipe.id}-${index}`} className="rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm">
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.16em] text-cyan-200/60">
                            {meal.slot}
                          </p>
                          <h3 className="mt-1 text-lg font-semibold leading-tight">{meal.recipe.name}</h3>
                        </div>
                        <button
                          title="Swap meal"
                          onClick={() => setSwaps((current) => toggleValue(current, key))}
                          className="glass-button flex h-9 w-9 items-center justify-center p-0"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mb-4 grid grid-cols-4 gap-2">
                        {[
                          ["kcal", meal.nutrition.calories],
                          ["P", `${meal.nutrition.protein}g`],
                          ["C", `${meal.nutrition.carbs}g`],
                          ["F", `${meal.nutrition.fat}g`]
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-xl bg-white/5 px-2 py-2 text-center">
                            <p className="text-sm font-semibold">{value}</p>
                            <p className="text-[10px] uppercase tracking-[0.12em] text-white/40">{label}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm leading-6 text-white/65">{meal.explanation}</p>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-300/20 text-lime-100">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/45">Nutrition Agent</p>
                  <h2 className="text-xl font-semibold">Macro dashboard</h2>
                </div>
              </div>

              <div className="mb-6 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-300/15 to-lime-300/10 p-5 text-center shadow-neon-lime">
                <Flame className="mx-auto mb-2 h-7 w-7 text-cyan-100" />
                <p className="text-4xl font-semibold">{totals.calories}</p>
                <p className="text-sm text-white/55">daily calories</p>
              </div>

              <div className="space-y-4">
                <MacroBar label="Protein" value={totals.protein} target={targetProtein} color="bg-cyan-300" />
                <MacroBar label="Carbs" value={totals.carbs} target={targetCarbs} color="bg-lime-300" />
                <MacroBar label="Fat" value={totals.fat} target={targetFat} color="bg-rose-300" />
                <MacroBar label="Fiber" value={totals.fiber} target={32} color="bg-violet-300" />
              </div>
            </div>
          </section>

          <section className="grid gap-5 xl:grid-cols-3">
            <div className="glass-card p-5 xl:col-span-2">
              <div className="mb-4 flex items-center gap-3">
                <ClipboardList className="h-5 w-5 text-cyan-200" />
                <h2 className="text-xl font-semibold">Grocery synthesis</h2>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {groceries.map(({ food, grams }) => (
                  <label key={food.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                    <span className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4 accent-cyan-300" />
                      {food.name}
                    </span>
                    <span className="text-white/45">{Math.round(grams)}g</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="mb-4 flex items-center gap-3">
                <Leaf className="h-5 w-5 text-lime-200" />
                <h2 className="text-xl font-semibold">How the planner works</h2>
              </div>
              <div className="space-y-3 text-sm text-white/65">
                <p className="rounded-xl bg-white/5 p-3">
                  <Scale className="mr-2 inline h-4 w-4 text-cyan-200" />
                  Constraint-aware filtering blocks allergens, disliked foods, incompatible diets, and budget mismatches.
                </p>
                <p className="rounded-xl bg-white/5 p-3">
                  <Apple className="mr-2 inline h-4 w-4 text-lime-200" />
                  Nutrition math is deterministic and comes from the local offline knowledge base.
                </p>
                <p className="rounded-xl bg-white/5 p-3">
                  <Utensils className="mr-2 inline h-4 w-4 text-rose-200" />
                  Meal swaps recompute the plan, macro dashboard, and grocery list instantly.
                </p>
              </div>
              <p className="mt-4 rounded-xl border border-amber-200/20 bg-amber-200/10 p-3 text-xs leading-5 text-amber-50/80">
                Educational planner only. Not medical or clinical nutrition advice.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
