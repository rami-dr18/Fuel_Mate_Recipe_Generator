package com.recipe.keycloak.dto;


import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecipeResponse {
    private String recipeName;
    private NutritionInfo nutrition;
    private List<IngredientInfo> ingredients;
    private List<String> instructions;
    private String prepTime;
    private int servings;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class NutritionInfo {
        private int calories;
        private String protein;
        private String carbs;
        private String fat;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class IngredientInfo {
        private String name;
        private String quantity;
        private String unit;
    }
}