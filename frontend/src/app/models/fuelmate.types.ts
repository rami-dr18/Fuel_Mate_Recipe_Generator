export interface Profile {
  gender: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
  goal: string;
  allergies: string[];
  keycloakId: string;
  tdee?: number;
}
export interface User {
  name: string;
  email?: string;
  username?: string;
  gender?: string;
  age: number;
  height: number;
  weight: number;
  activityLevel: string;
  goal: string;
  allergies: string[];
  keycloakId: string;
  tdee?: number;
}
export interface RecipeResponse {
  recipeName: string;
  nutrition: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
  ingredients: ingredient[];
  instructions: string[];
  prepTime: string;
  servings: number;
}
export interface ingredient {
  name: string;
  quantity: string;
  unit: string;
}
export interface SavedRecipe {
  totalCalories: number;
  cuisineType: string;
  recipeName: string;
  instructions: string;
}
