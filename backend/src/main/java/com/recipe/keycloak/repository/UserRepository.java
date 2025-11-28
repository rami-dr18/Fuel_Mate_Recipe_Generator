package com.recipe.keycloak.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.recipe.keycloak.model.UserProfile;
@Repository
public interface UserRepository  extends JpaRepository<UserProfile, Long> {
    UserProfile findByKeycloakId(String keycloakId);
}
