export type CostLevel = "low" | "medium" | "high";
export type MealType = "breakfast" | "lunch" | "snack" | "dinner";

export type Nutrition = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  sodium: number;
};

export type FoodItem = {
  id: string;
  name: string;
  category: string;
  servingGrams: number;
  nutritionPer100g: Nutrition;
  dietTags: string[];
  allergens: string[];
  cuisineTags: string[];
  costLevel: CostLevel;
};

export type RecipeIngredient = {
  foodId: string;
  grams: number;
};

export type Recipe = {
  id: string;
  name: string;
  mealType: MealType[];
  ingredients: RecipeIngredient[];
  instructions: string[];
  dietTags: string[];
  allergens: string[];
  cuisineTags: string[];
  costLevel: CostLevel;
};

export type UserProfile = {
  goal: "weight-loss" | "maintenance" | "muscle-gain";
  dailyCalories: number;
  mealsPerDay: number;
  dietType: "balanced" | "vegetarian" | "vegan" | "high-protein";
  allergies: string[];
  cuisinePreference: "any" | "indian" | "mediterranean" | "global";
  budget: CostLevel;
  dislikedFoods: string[];
};

export type PlannedMeal = {
  recipe: Recipe;
  slot: MealType;
  nutrition: Nutrition;
  score: number;
  explanation: string;
};

const n = (
  calories: number,
  protein: number,
  carbs: number,
  fat: number,
  fiber: number,
  sugar: number,
  sodium: number
): Nutrition => ({ calories, protein, carbs, fat, fiber, sugar, sodium });

export const foods: FoodItem[] = [
  ["oats", "Oats", "grain", 50, n(389, 16.9, 66.3, 6.9, 10.6, 0.9, 2), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["banana", "Banana", "fruit", 100, n(89, 1.1, 22.8, 0.3, 2.6, 12.2, 1), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["milk", "Milk", "dairy", 200, n(61, 3.2, 4.8, 3.3, 0, 5.1, 43), ["vegetarian"], ["dairy"], ["global"], "low"],
  ["greek-yogurt", "Greek yogurt", "dairy", 170, n(97, 9, 3.9, 5, 0, 3.6, 36), ["vegetarian", "high-protein"], ["dairy"], ["mediterranean", "global"], "medium"],
  ["paneer", "Paneer", "protein", 100, n(265, 18.3, 1.2, 20.8, 0, 1.2, 22), ["vegetarian", "high-protein"], ["dairy"], ["indian"], "medium"],
  ["tofu", "Tofu", "protein", 100, n(144, 17.3, 2.8, 8.7, 2.3, 0.6, 14), ["vegan", "vegetarian", "high-protein"], ["soy"], ["global"], "medium"],
  ["chickpeas", "Chickpeas", "legume", 100, n(164, 8.9, 27.4, 2.6, 7.6, 4.8, 7), ["vegan", "vegetarian"], [], ["indian", "mediterranean"], "low"],
  ["lentils", "Lentils", "legume", 100, n(116, 9, 20.1, 0.4, 7.9, 1.8, 2), ["vegan", "vegetarian", "high-protein"], [], ["indian", "mediterranean"], "low"],
  ["kidney-beans", "Kidney beans", "legume", 100, n(127, 8.7, 22.8, 0.5, 6.4, 0.3, 2), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["rice", "Cooked rice", "grain", 150, n(130, 2.7, 28.2, 0.3, 0.4, 0.1, 1), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["brown-rice", "Brown rice", "grain", 150, n(123, 2.7, 25.6, 1, 1.6, 0.2, 4), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["roti", "Whole wheat roti", "grain", 60, n(264, 9.6, 55, 1.5, 9, 0.4, 5), ["vegan", "vegetarian"], ["gluten"], ["indian"], "low"],
  ["whole-wheat-bread", "Whole wheat bread", "grain", 40, n(247, 13, 41, 4.2, 7, 6, 400), ["vegan", "vegetarian"], ["gluten"], ["global"], "low"],
  ["egg", "Egg", "protein", 50, n(143, 12.6, 0.7, 9.5, 0, 0.4, 142), ["high-protein"], ["egg"], ["global"], "low"],
  ["chicken-breast", "Chicken breast", "protein", 100, n(165, 31, 0, 3.6, 0, 0, 74), ["high-protein"], [], ["global"], "medium"],
  ["salmon", "Salmon", "protein", 100, n(208, 20.4, 0, 13.4, 0, 0, 59), ["high-protein"], ["fish"], ["global"], "high"],
  ["tuna", "Tuna", "protein", 100, n(132, 28, 0, 1.3, 0, 0, 47), ["high-protein"], ["fish"], ["global"], "medium"],
  ["quinoa", "Quinoa", "grain", 120, n(120, 4.4, 21.3, 1.9, 2.8, 0.9, 7), ["vegan", "vegetarian"], [], ["mediterranean", "global"], "medium"],
  ["sweet-potato", "Sweet potato", "vegetable", 130, n(86, 1.6, 20.1, 0.1, 3, 4.2, 55), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["potato", "Potato", "vegetable", 150, n(87, 1.9, 20.1, 0.1, 1.8, 0.9, 4), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["broccoli", "Broccoli", "vegetable", 90, n(35, 2.4, 7.2, 0.4, 3.3, 1.4, 41), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["spinach", "Spinach", "vegetable", 70, n(23, 2.9, 3.6, 0.4, 2.2, 0.4, 79), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["tomato", "Tomato", "vegetable", 80, n(18, 0.9, 3.9, 0.2, 1.2, 2.6, 5), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["cucumber", "Cucumber", "vegetable", 80, n(15, 0.7, 3.6, 0.1, 0.5, 1.7, 2), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["bell-pepper", "Bell pepper", "vegetable", 80, n(31, 1, 6, 0.3, 2.1, 4.2, 4), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["carrot", "Carrot", "vegetable", 80, n(41, 0.9, 9.6, 0.2, 2.8, 4.7, 69), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["onion", "Onion", "vegetable", 60, n(40, 1.1, 9.3, 0.1, 1.7, 4.2, 4), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["apple", "Apple", "fruit", 150, n(52, 0.3, 13.8, 0.2, 2.4, 10.4, 1), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["orange", "Orange", "fruit", 130, n(47, 0.9, 11.8, 0.1, 2.4, 9.4, 0), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["berries", "Mixed berries", "fruit", 100, n(57, 0.7, 14.5, 0.3, 5.3, 10, 1), ["vegan", "vegetarian"], [], ["global"], "medium"],
  ["avocado", "Avocado", "fat", 80, n(160, 2, 8.5, 14.7, 6.7, 0.7, 7), ["vegan", "vegetarian"], [], ["global"], "medium"],
  ["peanut-butter", "Peanut butter", "fat", 30, n(588, 25, 20, 50, 6, 9, 17), ["vegan", "vegetarian", "high-protein"], ["peanut"], ["global"], "medium"],
  ["almonds", "Almonds", "fat", 25, n(579, 21.2, 21.6, 49.9, 12.5, 4.4, 1), ["vegan", "vegetarian", "high-protein"], ["tree-nut"], ["global"], "medium"],
  ["olive-oil", "Olive oil", "fat", 10, n(884, 0, 0, 100, 0, 0, 2), ["vegan", "vegetarian"], [], ["mediterranean", "global"], "medium"],
  ["chia", "Chia seeds", "seed", 20, n(486, 16.5, 42.1, 30.7, 34.4, 0, 16), ["vegan", "vegetarian"], [], ["global"], "medium"],
  ["flaxseed", "Flaxseed", "seed", 15, n(534, 18.3, 28.9, 42.2, 27.3, 1.6, 30), ["vegan", "vegetarian"], [], ["global"], "medium"],
  ["protein-powder", "Whey protein", "supplement", 30, n(400, 80, 8, 6, 0, 4, 180), ["vegetarian", "high-protein"], ["dairy"], ["global"], "medium"],
  ["soy-protein", "Soy protein", "supplement", 30, n(388, 80, 7, 4, 3, 1, 900), ["vegan", "vegetarian", "high-protein"], ["soy"], ["global"], "medium"],
  ["hummus", "Hummus", "spread", 50, n(166, 7.9, 14.3, 9.6, 6, 0.3, 379), ["vegan", "vegetarian"], ["sesame"], ["mediterranean"], "medium"],
  ["mozzarella", "Mozzarella", "dairy", 50, n(280, 28, 3.1, 17, 0, 1.2, 627), ["vegetarian", "high-protein"], ["dairy"], ["global"], "medium"],
  ["cottage-cheese", "Cottage cheese", "dairy", 100, n(98, 11.1, 3.4, 4.3, 0, 2.7, 364), ["vegetarian", "high-protein"], ["dairy"], ["global"], "medium"],
  ["black-beans", "Black beans", "legume", 100, n(132, 8.9, 23.7, 0.5, 8.7, 0.3, 1), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["corn", "Corn", "grain", 80, n(96, 3.4, 21, 1.5, 2.4, 4.5, 1), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["mushroom", "Mushroom", "vegetable", 80, n(22, 3.1, 3.3, 0.3, 1, 2, 5), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["zucchini", "Zucchini", "vegetable", 100, n(17, 1.2, 3.1, 0.3, 1, 2.5, 8), ["vegan", "vegetarian"], [], ["mediterranean", "global"], "low"],
  ["dates", "Dates", "fruit", 30, n(282, 2.5, 75, 0.4, 8, 63, 2), ["vegan", "vegetarian"], [], ["global"], "medium"],
  ["raisins", "Raisins", "fruit", 30, n(299, 3.1, 79, 0.5, 3.7, 59, 11), ["vegan", "vegetarian"], [], ["global"], "low"],
  ["pumpkin-seeds", "Pumpkin seeds", "seed", 25, n(559, 30.2, 10.7, 49, 6, 1.4, 7), ["vegan", "vegetarian", "high-protein"], [], ["global"], "medium"],
  ["green-peas", "Green peas", "legume", 100, n(81, 5.4, 14.5, 0.4, 5.7, 5.7, 5), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["cauliflower", "Cauliflower", "vegetable", 100, n(25, 1.9, 5, 0.3, 2, 1.9, 30), ["vegan", "vegetarian"], [], ["indian", "global"], "low"],
  ["turkey", "Turkey", "protein", 100, n(135, 30, 0, 1, 0, 0, 55), ["high-protein"], [], ["global"], "medium"],
  ["shrimp", "Shrimp", "protein", 100, n(99, 24, 0.2, 0.3, 0, 0, 111), ["high-protein"], ["shellfish"], ["global"], "high"],
  ["edamame", "Edamame", "legume", 100, n(121, 11.9, 8.9, 5.2, 5.2, 2.2, 6), ["vegan", "vegetarian", "high-protein"], ["soy"], ["global"], "medium"]
].map(([id, name, category, servingGrams, nutritionPer100g, dietTags, allergens, cuisineTags, costLevel]) => ({
  id,
  name,
  category,
  servingGrams,
  nutritionPer100g,
  dietTags,
  allergens,
  cuisineTags,
  costLevel
})) as FoodItem[];

export const recipes: Recipe[] = [
  { id: "oats-banana-protein", name: "Oats Banana Protein Bowl", mealType: ["breakfast"], ingredients: [{ foodId: "oats", grams: 60 }, { foodId: "banana", grams: 100 }, { foodId: "milk", grams: 180 }, { foodId: "chia", grams: 12 }], instructions: ["Simmer oats with milk.", "Top with banana and chia."], dietTags: ["vegetarian"], allergens: ["dairy"], cuisineTags: ["global"], costLevel: "low" },
  { id: "vegan-berry-oats", name: "Vegan Berry Chia Oats", mealType: ["breakfast"], ingredients: [{ foodId: "oats", grams: 55 }, { foodId: "berries", grams: 90 }, { foodId: "chia", grams: 15 }, { foodId: "soy-protein", grams: 20 }], instructions: ["Cook oats with water.", "Fold in berries, chia, and soy protein."], dietTags: ["vegan", "vegetarian", "high-protein"], allergens: ["soy"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "paneer-roti-roll", name: "Paneer Roti Power Roll", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "paneer", grams: 120 }, { foodId: "roti", grams: 90 }, { foodId: "bell-pepper", grams: 70 }, { foodId: "onion", grams: 40 }], instructions: ["Saute paneer and vegetables.", "Wrap in warm roti."], dietTags: ["vegetarian", "high-protein"], allergens: ["dairy", "gluten"], cuisineTags: ["indian"], costLevel: "medium" },
  { id: "rajma-rice-bowl", name: "Rajma Brown Rice Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "kidney-beans", grams: 160 }, { foodId: "brown-rice", grams: 170 }, { foodId: "tomato", grams: 80 }, { foodId: "onion", grams: 50 }], instructions: ["Warm rajma masala.", "Serve over brown rice with salad."], dietTags: ["vegan", "vegetarian"], allergens: [], cuisineTags: ["indian"], costLevel: "low" },
  { id: "lentil-spinach-rice", name: "Dal Spinach Rice Plate", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "lentils", grams: 180 }, { foodId: "rice", grams: 150 }, { foodId: "spinach", grams: 80 }, { foodId: "olive-oil", grams: 8 }], instructions: ["Cook lentils with spinach.", "Serve with rice."], dietTags: ["vegan", "vegetarian"], allergens: [], cuisineTags: ["indian"], costLevel: "low" },
  { id: "tofu-quinoa-stir", name: "Tofu Quinoa Stir Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "tofu", grams: 150 }, { foodId: "quinoa", grams: 160 }, { foodId: "broccoli", grams: 100 }, { foodId: "bell-pepper", grams: 80 }], instructions: ["Sear tofu.", "Toss with quinoa and vegetables."], dietTags: ["vegan", "vegetarian", "high-protein"], allergens: ["soy"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "chicken-sweet-potato", name: "Chicken Sweet Potato Plate", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "chicken-breast", grams: 160 }, { foodId: "sweet-potato", grams: 220 }, { foodId: "broccoli", grams: 120 }, { foodId: "olive-oil", grams: 8 }], instructions: ["Grill chicken.", "Serve with roasted sweet potato and broccoli."], dietTags: ["high-protein"], allergens: [], cuisineTags: ["global"], costLevel: "medium" },
  { id: "salmon-avocado-rice", name: "Salmon Avocado Rice Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "salmon", grams: 140 }, { foodId: "brown-rice", grams: 160 }, { foodId: "avocado", grams: 70 }, { foodId: "cucumber", grams: 80 }], instructions: ["Bake salmon.", "Serve with rice, avocado, and cucumber."], dietTags: ["high-protein"], allergens: ["fish"], cuisineTags: ["global"], costLevel: "high" },
  { id: "greek-yogurt-fruit", name: "Greek Yogurt Fruit Crunch", mealType: ["snack", "breakfast"], ingredients: [{ foodId: "greek-yogurt", grams: 180 }, { foodId: "berries", grams: 90 }, { foodId: "almonds", grams: 18 }], instructions: ["Layer yogurt, berries, and almonds."], dietTags: ["vegetarian", "high-protein"], allergens: ["dairy", "tree-nut"], cuisineTags: ["mediterranean", "global"], costLevel: "medium" },
  { id: "hummus-toast", name: "Hummus Veg Toast", mealType: ["snack", "breakfast"], ingredients: [{ foodId: "whole-wheat-bread", grams: 70 }, { foodId: "hummus", grams: 60 }, { foodId: "cucumber", grams: 80 }, { foodId: "tomato", grams: 70 }], instructions: ["Toast bread.", "Spread hummus and add vegetables."], dietTags: ["vegan", "vegetarian"], allergens: ["gluten", "sesame"], cuisineTags: ["mediterranean"], costLevel: "medium" },
  { id: "egg-avocado-toast", name: "Egg Avocado Toast", mealType: ["breakfast"], ingredients: [{ foodId: "egg", grams: 100 }, { foodId: "whole-wheat-bread", grams: 70 }, { foodId: "avocado", grams: 60 }, { foodId: "tomato", grams: 60 }], instructions: ["Cook eggs.", "Serve over avocado toast."], dietTags: ["high-protein"], allergens: ["egg", "gluten"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "cottage-cheese-bowl", name: "Cottage Cheese Berry Bowl", mealType: ["snack", "breakfast"], ingredients: [{ foodId: "cottage-cheese", grams: 180 }, { foodId: "berries", grams: 100 }, { foodId: "flaxseed", grams: 12 }], instructions: ["Mix and serve chilled."], dietTags: ["vegetarian", "high-protein"], allergens: ["dairy"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "black-bean-corn-bowl", name: "Black Bean Corn Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "black-beans", grams: 170 }, { foodId: "corn", grams: 90 }, { foodId: "brown-rice", grams: 140 }, { foodId: "avocado", grams: 50 }], instructions: ["Combine beans, corn, rice, and avocado."], dietTags: ["vegan", "vegetarian"], allergens: [], cuisineTags: ["global"], costLevel: "low" },
  { id: "protein-smoothie", name: "Protein Recovery Smoothie", mealType: ["snack"], ingredients: [{ foodId: "protein-powder", grams: 30 }, { foodId: "banana", grams: 110 }, { foodId: "milk", grams: 220 }, { foodId: "peanut-butter", grams: 15 }], instructions: ["Blend until smooth."], dietTags: ["vegetarian", "high-protein"], allergens: ["dairy", "peanut"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "vegan-protein-smoothie", name: "Vegan Protein Smoothie", mealType: ["snack"], ingredients: [{ foodId: "soy-protein", grams: 30 }, { foodId: "banana", grams: 110 }, { foodId: "berries", grams: 80 }, { foodId: "flaxseed", grams: 12 }], instructions: ["Blend with cold water."], dietTags: ["vegan", "vegetarian", "high-protein"], allergens: ["soy"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "chana-salad", name: "Chana Crunch Salad", mealType: ["lunch", "snack"], ingredients: [{ foodId: "chickpeas", grams: 180 }, { foodId: "cucumber", grams: 90 }, { foodId: "tomato", grams: 90 }, { foodId: "onion", grams: 35 }, { foodId: "olive-oil", grams: 8 }], instructions: ["Toss everything with lemon and spices."], dietTags: ["vegan", "vegetarian"], allergens: [], cuisineTags: ["indian", "mediterranean"], costLevel: "low" },
  { id: "turkey-quinoa", name: "Turkey Quinoa Lean Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "turkey", grams: 150 }, { foodId: "quinoa", grams: 160 }, { foodId: "zucchini", grams: 100 }, { foodId: "mushroom", grams: 90 }], instructions: ["Cook turkey and vegetables.", "Serve over quinoa."], dietTags: ["high-protein"], allergens: [], cuisineTags: ["global"], costLevel: "medium" },
  { id: "edamame-rice", name: "Edamame Veg Rice Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "edamame", grams: 150 }, { foodId: "brown-rice", grams: 160 }, { foodId: "carrot", grams: 80 }, { foodId: "mushroom", grams: 80 }], instructions: ["Warm rice and edamame.", "Top with sauteed vegetables."], dietTags: ["vegan", "vegetarian", "high-protein"], allergens: ["soy"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "shrimp-potato", name: "Shrimp Potato Skillet", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "shrimp", grams: 150 }, { foodId: "potato", grams: 220 }, { foodId: "bell-pepper", grams: 80 }, { foodId: "olive-oil", grams: 8 }], instructions: ["Saute shrimp and vegetables.", "Serve with potato."], dietTags: ["high-protein"], allergens: ["shellfish"], cuisineTags: ["global"], costLevel: "high" },
  { id: "fruit-nut-energy", name: "Fruit Nut Energy Box", mealType: ["snack"], ingredients: [{ foodId: "apple", grams: 150 }, { foodId: "almonds", grams: 25 }, { foodId: "dates", grams: 25 }], instructions: ["Pack together as a snack box."], dietTags: ["vegan", "vegetarian"], allergens: ["tree-nut"], cuisineTags: ["global"], costLevel: "medium" },
  { id: "pea-paneer-rice", name: "Matar Paneer Rice Bowl", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "paneer", grams: 110 }, { foodId: "green-peas", grams: 90 }, { foodId: "rice", grams: 150 }, { foodId: "tomato", grams: 80 }], instructions: ["Cook paneer with peas and tomato.", "Serve with rice."], dietTags: ["vegetarian", "high-protein"], allergens: ["dairy"], cuisineTags: ["indian"], costLevel: "medium" },
  { id: "cauliflower-chickpea", name: "Cauliflower Chickpea Plate", mealType: ["lunch", "dinner"], ingredients: [{ foodId: "cauliflower", grams: 160 }, { foodId: "chickpeas", grams: 170 }, { foodId: "roti", grams: 60 }, { foodId: "olive-oil", grams: 8 }], instructions: ["Roast cauliflower and chickpeas.", "Serve with roti."], dietTags: ["vegan", "vegetarian"], allergens: ["gluten"], cuisineTags: ["indian"], costLevel: "low" }
];

const costRank: Record<CostLevel, number> = { low: 0, medium: 1, high: 2 };
const foodById = new Map(foods.map((food) => [food.id, food]));

export function addNutrition(a: Nutrition, b: Nutrition): Nutrition {
  return {
    calories: a.calories + b.calories,
    protein: a.protein + b.protein,
    carbs: a.carbs + b.carbs,
    fat: a.fat + b.fat,
    fiber: a.fiber + b.fiber,
    sugar: a.sugar + b.sugar,
    sodium: a.sodium + b.sodium
  };
}

export function roundNutrition(value: Nutrition): Nutrition {
  return {
    calories: Math.round(value.calories),
    protein: Math.round(value.protein),
    carbs: Math.round(value.carbs),
    fat: Math.round(value.fat),
    fiber: Math.round(value.fiber),
    sugar: Math.round(value.sugar),
    sodium: Math.round(value.sodium)
  };
}

export function calculateRecipeNutrition(recipe: Recipe): Nutrition {
  return roundNutrition(
    recipe.ingredients.reduce<Nutrition>((total, ingredient) => {
      const food = foodById.get(ingredient.foodId);
      if (!food) return total;
      const factor = ingredient.grams / 100;
      return addNutrition(total, {
        calories: food.nutritionPer100g.calories * factor,
        protein: food.nutritionPer100g.protein * factor,
        carbs: food.nutritionPer100g.carbs * factor,
        fat: food.nutritionPer100g.fat * factor,
        fiber: food.nutritionPer100g.fiber * factor,
        sugar: food.nutritionPer100g.sugar * factor,
        sodium: food.nutritionPer100g.sodium * factor
      });
    }, n(0, 0, 0, 0, 0, 0, 0))
  );
}

export function isRecipeAllowed(recipe: Recipe, profile: UserProfile) {
  const allergyBlocked = recipe.allergens.some((allergen) => profile.allergies.includes(allergen));
  const dislikedBlocked = recipe.ingredients.some((ingredient) => profile.dislikedFoods.includes(ingredient.foodId));
  const dietBlocked =
    profile.dietType !== "balanced" &&
    !recipe.dietTags.includes(profile.dietType) &&
    !(profile.dietType === "high-protein" && recipe.dietTags.includes("high-protein"));
  const cuisineBlocked =
    profile.cuisinePreference !== "any" &&
    profile.cuisinePreference !== "global" &&
    !recipe.cuisineTags.includes(profile.cuisinePreference);
  const costBlocked = costRank[recipe.costLevel] > costRank[profile.budget];

  return !allergyBlocked && !dislikedBlocked && !dietBlocked && !cuisineBlocked && !costBlocked;
}

export function planMeals(profile: UserProfile, swappedIds: string[] = []): PlannedMeal[] {
  const pattern: MealType[] =
    profile.mealsPerDay === 3 ? ["breakfast", "lunch", "dinner"] : ["breakfast", "lunch", "snack", "dinner"];
  const perMealTarget = profile.dailyCalories / pattern.length;
  const selectedIds = new Set<string>();

  return pattern.map((mealType, index) => {
    const candidates = recipes
      .filter((recipe) => recipe.mealType.includes(mealType))
      .filter((recipe) => isRecipeAllowed(recipe, profile))
      .filter((recipe) => !selectedIds.has(recipe.id))
      .map((recipe) => {
        const nutrition = calculateRecipeNutrition(recipe);
        const proteinBonus = profile.goal === "muscle-gain" || profile.dietType === "high-protein" ? nutrition.protein * 3 : nutrition.protein;
        const calorieDistance = Math.abs(nutrition.calories - perMealTarget);
        const cuisineBonus =
          profile.cuisinePreference !== "any" && recipe.cuisineTags.includes(profile.cuisinePreference) ? 80 : 0;
        return {
          recipe,
          nutrition,
          score: calorieDistance - proteinBonus - cuisineBonus
        };
      })
      .sort((a, b) => a.score - b.score);

    const swapOffset = swappedIds.includes(`${mealType}-${index}`) ? 1 : 0;
    const planned = candidates[swapOffset] ?? candidates[0] ?? {
      recipe: recipes.find((recipe) => recipe.mealType.includes(mealType)) ?? recipes[0],
      nutrition: calculateRecipeNutrition(recipes[0]),
      score: 9999
    };
    selectedIds.add(planned.recipe.id);

    return {
      ...planned,
      slot: mealType,
      explanation: makeExplanation(planned.recipe, planned.nutrition, profile)
    };
  });
}

export function totalNutrition(meals: PlannedMeal[]) {
  return roundNutrition(meals.reduce((total, meal) => addNutrition(total, meal.nutrition), n(0, 0, 0, 0, 0, 0, 0)));
}

export function groceryList(meals: PlannedMeal[]) {
  const totals = new Map<string, number>();
  meals.forEach((meal) => {
    meal.recipe.ingredients.forEach((ingredient) => {
      totals.set(ingredient.foodId, (totals.get(ingredient.foodId) ?? 0) + ingredient.grams);
    });
  });
  return Array.from(totals.entries())
    .map(([foodId, grams]) => ({ food: foodById.get(foodId), grams }))
    .filter((item): item is { food: FoodItem; grams: number } => Boolean(item.food))
    .sort((a, b) => a.food.category.localeCompare(b.food.category));
}

export function makeExplanation(recipe: Recipe, nutrition: Nutrition, profile: UserProfile) {
  const fit = nutrition.protein >= 25 ? "high-protein" : nutrition.fiber >= 8 ? "fiber-forward" : "balanced";
  const diet = profile.dietType === "balanced" ? "your selected constraints" : `${profile.dietType} preferences`;
  return `${recipe.name} is a ${fit} pick that fits ${diet}, stays within the ${profile.budget} budget tier, and contributes ${nutrition.protein}g protein with ${nutrition.fiber}g fiber.`;
}

export function exportMarkdown(profile: UserProfile, meals: PlannedMeal[]) {
  const totals = totalNutrition(meals);
  return [
    "# NutriGlass Agent Meal Plan",
    "",
    `Goal: ${profile.goal}`,
    `Calories target: ${profile.dailyCalories} kcal`,
    `Diet: ${profile.dietType}`,
    "",
    "## Meals",
    ...meals.map(
      (meal) =>
        `- ${meal.recipe.name}: ${meal.nutrition.calories} kcal, ${meal.nutrition.protein}g protein, ${meal.nutrition.carbs}g carbs, ${meal.nutrition.fat}g fat`
    ),
    "",
    "## Daily Totals",
    `Calories: ${totals.calories} kcal`,
    `Protein: ${totals.protein}g`,
    `Carbs: ${totals.carbs}g`,
    `Fat: ${totals.fat}g`,
    `Fiber: ${totals.fiber}g`
  ].join("\n");
}
