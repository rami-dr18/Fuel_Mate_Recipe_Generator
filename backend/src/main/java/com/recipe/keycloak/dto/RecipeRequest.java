package com.recipe.keycloak.dto;

import java.util.List;
import lombok.Data;

@Data
public class RecipeRequest {
    private List<String> ingredients;
    private String dietaryPreferences;
    private String cuisine;
    private String prepTime;
}