package com.recipe.keycloak.model;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.recipe.keycloak.enums.ActivityLevel;
import com.recipe.keycloak.enums.Gender;
import com.recipe.keycloak.enums.Goal;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
@Data
@Entity
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "user_profiles")
public class UserProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "keycloak_id", unique = true, nullable = false)
    private String keycloakId;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;
    
    private int age;
    private double weight; // kg
    private double height; // cm
    
    @Enumerated(EnumType.STRING)
    private ActivityLevel activityLevel;
    
    @Enumerated(EnumType.STRING)
    private Goal goal;
    
    @ElementCollection
    @CollectionTable(name = "user_allergies", joinColumns = @JoinColumn(name = "user_id"))
    @Builder.Default
    private List<String> allergies = new ArrayList<>();
    @JsonProperty("TDEE") 
    @Column(name="TDEE")
    private float TDEE;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<MealLog> mealLogs = new ArrayList<>();
}
