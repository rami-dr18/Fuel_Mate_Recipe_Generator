package com.recipe.keycloak.dto;

import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public class SavedRecipeResponse {
private double totalCalories;
private String cuisineType;
private String recipeName;
private String instructions;
}
