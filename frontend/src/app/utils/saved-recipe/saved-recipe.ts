import { Component, inject, input, OnInit, signal, ViewChild, ElementRef } from '@angular/core';
import { RecipeGeneration } from '../../services/recipe/recipe-generation';
import { SavedRecipe as SavedRecipeModel } from '../../models/fuelmate.types';

@Component({
  selector: 'app-saved-recipe',
  imports: [],
  templateUrl: './saved-recipe.html',
  styleUrl: './saved-recipe.css',
})
export class SavedRecipe implements OnInit {
  @ViewChild('recipeModal') recipeModal!: ElementRef<HTMLDialogElement>;

  keycloakId = input<string>('');
  recipeService = inject(RecipeGeneration);

  savedRecipes = signal<SavedRecipeModel[]>([]);
  selectedRecipe = signal<SavedRecipeModel | null>(null);
  isModalOpen = signal(false);

  ngOnInit(): void {
    this.recipeService.getSavedRecipes(this.keycloakId()).subscribe({
      next: (data: any) => {
        console.log('Saved recipes:', data);
        this.savedRecipes.set(data);
      },
      error: (error) => {
        console.error('Error fetching saved recipes:', error);
      },
    });
  }

  openModal(recipe: SavedRecipeModel) {
    console.log('Opening modal for recipe:', recipe);
    this.selectedRecipe.set(recipe);
    this.getInstructionsList();
    this.isModalOpen.set(true);

    // Use setTimeout to ensure DOM is updated
    setTimeout(() => {
      if (this.recipeModal?.nativeElement) {
        this.recipeModal.nativeElement.showModal();
      }
    }, 0);
  }

  closeModal() {
    console.log('Closing modal');
    this.isModalOpen.set(false);

    if (this.recipeModal?.nativeElement) {
      this.recipeModal.nativeElement.close();
    }

    // Clear selection after closing
    setTimeout(() => {
      this.selectedRecipe.set(null);
    }, 200);
  }
  getInstructionsList(): string[] {
    if (!this.selectedRecipe()?.instructions) {
      return [];
    }

    return this.selectedRecipe()!
      .instructions.split('.')
      .map((instruction) => instruction.trim())
      .filter((instruction) => instruction.length > 0);
  }
}
