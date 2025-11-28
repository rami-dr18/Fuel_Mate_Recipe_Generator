package com.recipe.keycloak.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.recipe.keycloak.model.Ingredient;

public interface IngredientRepository extends JpaRepository<Ingredient, Long> {
 Optional <Ingredient> findByName(String name);
}
