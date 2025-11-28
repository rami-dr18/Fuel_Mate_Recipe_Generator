package com.recipe.keycloak.service.recipe;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.recipe.keycloak.dto.RecipeResponse;
import com.recipe.keycloak.dto.SavedRecipeResponse;
import com.recipe.keycloak.model.Ingredient;
import com.recipe.keycloak.model.Recipe;
import com.recipe.keycloak.model.RecipeIngredient;
import com.recipe.keycloak.repository.IngredientRepository;
import com.recipe.keycloak.repository.RecipeRepository;
import com.recipe.keycloak.service.geminiService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecipeService {
    private final geminiService geminiService;
    private final PromptService promptService;
    private final ObjectMapper objectMapper;
    private final RecipeRepository recipeRepository;
    private final IngredientRepository ingredientRepository;

    public RecipeResponse generateRecipe(List<String> ingredients, String dietaryPreferences,
            String cuisine, String prepTime) {
        String prompt = promptService.buildRecipePrompt(ingredients, dietaryPreferences, cuisine, prepTime);
        String geminiResponse = geminiService.generateText(prompt);

        try {
            String jsonResponse = extractJson(geminiResponse);
            return objectMapper.readValue(jsonResponse, RecipeResponse.class);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse recipe response: " + e.getMessage(), e);
        }
    }

    private String extractJson(String response) {
        String cleaned = response.trim();

        // Remove markdown code blocks
        if (cleaned.startsWith("```json")) {
            cleaned = cleaned.substring(7);
        } else if (cleaned.startsWith("```")) {
            cleaned = cleaned.substring(3);
        }

        if (cleaned.endsWith("```")) {
            cleaned = cleaned.substring(0, cleaned.length() - 3);
        }

        return cleaned.trim();
    }

    @Transactional
    public Recipe saveRecipe(RecipeResponse response, String cuisine ,String keycloakId) {
        Recipe recipe = Recipe.builder()
                .name(response.getRecipeName())
                .cuisineType(cuisine)
                .totalCalories(response.getNutrition().getCalories())
                .instructions(String.join("\n", response.getInstructions()))
                .recipeIngredients(new ArrayList<>())
                .totalCalories(response.getNutrition().getCalories())
                .keycloakId(keycloakId)
                .build();
        Recipe savedRecipe = recipeRepository.save(recipe);
        List<RecipeIngredient> recipeIngredients = new ArrayList<>();
        for (RecipeResponse.IngredientInfo ingredientInfo : response.getIngredients()) {
            Ingredient ingredient = ingredientRepository.findByName(ingredientInfo.getName()).orElseGet(
                    () -> {
                        Ingredient newIngredient = Ingredient.builder()
                                .name(ingredientInfo.getName())
                                .recipeIngredients(new ArrayList<>())
                                .build();
                        return ingredientRepository.save(newIngredient);
                    });
            RecipeIngredient recipeIngredient =
            RecipeIngredient.builder()
            .recipe(savedRecipe)
            .ingredient(ingredient)
            .quantity(ingredientInfo.getQuantity())
            .unit(ingredientInfo.getUnit())
            .build();
            recipeIngredients.add(recipeIngredient);
        }
        savedRecipe.setRecipeIngredients(recipeIngredients);
        savedRecipe.setKeycloakId(keycloakId);
        return recipeRepository.save(savedRecipe);
    }
     public List<SavedRecipeResponse> getSavedRecipes(String keycloakId) {
        List<Recipe> recipes = recipeRepository.findByKeycloakId(keycloakId);
        
        return recipes.stream()
                .map(recipe -> {
                    SavedRecipeResponse response = new SavedRecipeResponse();
                    response.setRecipeName(recipe.getName());
                    response.setCuisineType(recipe.getCuisineType());
                    response.setTotalCalories(recipe.getTotalCalories());
                    response.setInstructions(recipe.getInstructions());
                    return response;
                })
                .collect(Collectors.toList());
    }
}