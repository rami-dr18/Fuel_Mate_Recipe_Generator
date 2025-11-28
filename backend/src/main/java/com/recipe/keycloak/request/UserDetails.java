package com.recipe.keycloak.request;

import java.util.ArrayList;
import java.util.List;

import com.recipe.keycloak.enums.ActivityLevel;
import com.recipe.keycloak.enums.Gender;
import com.recipe.keycloak.enums.Goal;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserDetails {
    private String keycloakId;
    private Gender gender;
    private int age;
    private double weight; // kg
    private double height; // cm
    private ActivityLevel activityLevel;
    private Goal goal;
    @Builder.Default
    private List<String> allergies = new ArrayList<>();
    private float TDEE;
}
