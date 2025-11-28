import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RecipeResponse, SavedRecipe } from '../../models/fuelmate.types';

@Injectable({
  providedIn: 'root',
})
export class RecipeGeneration {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/fuelmate/recipe';

  generateRecipe(ingredients: string[], dietaryNeeds: string, cuisine: string, prepTime: string) {
    const requestBody = {
      ingredients,
      dietaryNeeds,
      cuisine,
      prepTime,
    };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    return this.http.post<RecipeResponse>(`${this.apiUrl}/generate`, requestBody, { headers });
  }
  saveRecipe(recipe: RecipeResponse, cuisine: String, userId: string) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return this.http.post(`${this.apiUrl}/save?cuisine=${cuisine}&keycloakId=${userId}`, recipe);
  }
  getSavedRecipes(userId: string) {
    return this.http.get<SavedRecipe[]>(`${this.apiUrl}/saved-recipes?keycloakId=${userId}`);
  }
}
