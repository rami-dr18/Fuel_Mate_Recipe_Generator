package com.recipe.keycloak.controller.Recipe;



import org.springframework.web.bind.annotation.*;

import java.util.List;

import org.springframework.http.HttpStatus;
import com.recipe.keycloak.dto.RecipeRequest;
import com.recipe.keycloak.dto.RecipeResponse;
import com.recipe.keycloak.dto.SavedRecipeResponse;
import com.recipe.keycloak.model.Recipe;
import com.recipe.keycloak.service.recipe.RecipeService;

import lombok.RequiredArgsConstructor;
@RestController
@RequestMapping("${api.prefix}/recipe")
@RequiredArgsConstructor
public class RecipeController {
     private final RecipeService recipeService;
  @PostMapping("/generate")
    public RecipeResponse generateRecipe(@RequestBody RecipeRequest request) {
        return recipeService.generateRecipe(
            request.getIngredients(),
            request.getDietaryPreferences(),
            request.getCuisine(),
            request.getPrepTime()
        );
    }

    @PostMapping("/save")
    @ResponseStatus(HttpStatus.CREATED)
    public Recipe saveRecipe(@RequestBody RecipeResponse response, @RequestParam String cuisine ,@RequestParam String keycloakId) {
         return recipeService.saveRecipe(response, cuisine ,keycloakId);
    }
    @GetMapping("/saved-recipes")
    @ResponseStatus(HttpStatus.OK)
    public List<SavedRecipeResponse> getSavedRecipes(@RequestParam String keycloakId) {
        return recipeService.getSavedRecipes(keycloakId);
    }
}
