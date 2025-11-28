import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipeGeneration } from '../../services/recipe/recipe-generation';
import { RecipeResponse } from '../../models/fuelmate.types';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-recipe-generator',
  imports: [FormsModule],
  templateUrl: './recipe-generator.html',
  styleUrl: './recipe-generator.css',
})
export class RecipeGenerator implements OnInit {
  private readonly authService = inject(Auth);
  authenticated = false;
  recipeService = inject(RecipeGeneration);
  ingredients = signal<string[]>([]);
  diaetaryNeeds = signal<string>('None');
  cuisine = signal<string>('Any');
  prepTime = signal<string>('Any');

  keycloakId = signal<string>('');

  // Add signals to store recipe data and loading state
  recipe = signal<RecipeResponse | null>(null);
  isLoading = signal<boolean>(false);
  error = signal<string>('');

  addIngredient(ingredient: string) {
    if (ingredient && !this.ingredients().includes(ingredient)) {
      this.ingredients.update((ingredients) => [...ingredients, ingredient]);
    }
    console.log('Added ingredient:', ingredient);
  }

  removeIngredient(ingredient: string) {
    this.ingredients.update((ingredients) => ingredients.filter((i) => i !== ingredient));
  }

  onDietaryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.diaetaryNeeds.set(value);
    console.log('Dietary needs changed:', value);
  }

  onCuisineChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.cuisine.set(value);
    console.log('Cuisine changed:', value);
  }

  onPrepTimeChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.prepTime.set(value);
    console.log('Prep time changed:', value);
  }

  generateRecipe() {
    if (this.ingredients().length === 0) {
      this.error.set('Please add at least one ingredient');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');

    // Ensure we send proper values, not empty strings
    const dietaryNeeds = this.diaetaryNeeds() || 'None';
    const cuisine = this.cuisine() || 'Any';
    const prepTime = this.prepTime() || 'Any';

    this.recipeService
      .generateRecipe(this.ingredients(), dietaryNeeds, cuisine, prepTime)
      .subscribe({
        next: (response) => {
          console.log('Generated Recipe:', response);
          this.recipe.set(response);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error generating recipe:', error);
          this.error.set('Failed to generate recipe. Please try again.');
          this.isLoading.set(false);
        },
      });
  }

  generateAnother() {
    this.recipe.set(null);
    this.error.set('');
  }
  login() {
    this.authService.keycloakLogin();
  }
  register() {
    this.authService.keycloakRegister();
  }
  saveRecipe() {
    if (!this.recipe()) {
      this.error.set('No recipe to save');
      return;
    }
    this.isLoading.set(true);
    this.error.set('');

    this.recipeService.saveRecipe(this.recipe()!, this.cuisine(), this.keycloakId()).subscribe({
      next: () => {
        console.log('Recipe saved successfully');
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error saving recipe:', error);
        this.error.set('Failed to save recipe. Please try again.');
        this.isLoading.set(false);
      },
    });
  }
  async ngOnInit() {
    this.authenticated = this.authService.authenticated;
    if (this.authenticated) {
      const profile = await this.authService.keycloak.loadUserProfile();
      this.keycloakId.set(profile.id || '');
      console.log('User Keycloak ID:', this.keycloakId());
    }
  }
}
