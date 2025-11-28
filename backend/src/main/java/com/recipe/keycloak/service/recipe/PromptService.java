package com.recipe.keycloak.service.recipe;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
public class PromptService {

    public String buildRecipePrompt(List<String> ingredients, String dietaryPreferences,
            String cuisine, String prepTime) {
        try {
            String template = loadTemplate("prompts/recipe-generation-prompt.txt");
            if (dietaryPreferences == null || dietaryPreferences.isEmpty()) {
                dietaryPreferences = "None";
            }
            if (cuisine == null || cuisine.isEmpty()) {
                cuisine = "Any";
            }
            if (prepTime == null || prepTime.isEmpty()) {
                prepTime = "Any";
            }
            return template
                    .replace("{ingredients}", String.join(", ", ingredients))
                    .replace("{dietaryPreferences}", dietaryPreferences)
                    .replace("{cuisine}", cuisine)
                    .replace("{prepTime}", prepTime);

        } catch (IOException e) {
            throw new RuntimeException("Failed to load prompt template", e);
        }
    }

    private String loadTemplate(String path) throws IOException {
        ClassPathResource resource = new ClassPathResource(path);
        return new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
    }
}