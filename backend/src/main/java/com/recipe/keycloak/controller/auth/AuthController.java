package com.recipe.keycloak.controller.auth;

import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;

import com.recipe.keycloak.model.UserProfile;
import com.recipe.keycloak.repository.UserRepository;
import com.recipe.keycloak.request.UserDetails;
import com.recipe.keycloak.request.UpdateRequest;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("${api.prefix}/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserRepository userRepository;

    @PostMapping("/add")
    @ResponseStatus(HttpStatus.CREATED)
    public void addUser(@RequestBody UserDetails userDetails) {
        UserProfile userProfile = UserProfile.builder()
                .keycloakId(userDetails.getKeycloakId())
                .gender(userDetails.getGender())
                .age(userDetails.getAge())
                .weight(userDetails.getWeight())
                .height(userDetails.getHeight())
                .activityLevel(userDetails.getActivityLevel())
                .goal(userDetails.getGoal())
                .allergies(userDetails.getAllergies())
                .TDEE(userDetails.getTDEE())
                .build();
        userRepository.save(userProfile);
    }
    @GetMapping("/details")
    @ResponseStatus(HttpStatus.OK)
    public UserDetails getUserDetails(@RequestParam String keycloakId) {
        UserProfile userProfile = userRepository.findByKeycloakId(keycloakId);
        if (userProfile == null) {
            return null; 
        }
        return UserDetails.builder()
                .keycloakId(userProfile.getKeycloakId())
                .gender(userProfile.getGender())
                .age(userProfile.getAge())
                .weight(userProfile.getWeight())
                .height(userProfile.getHeight())
                .activityLevel(userProfile.getActivityLevel())
                .goal(userProfile.getGoal())
                .allergies(userProfile.getAllergies())
                .TDEE(userProfile.getTDEE())
                .build();
    }
    @PutMapping("/update")
    @ResponseStatus(HttpStatus.OK)
    public void updateUser(@RequestParam String keycloakId,@RequestBody UpdateRequest userDetails) {
        UserProfile userProfile = userRepository.findByKeycloakId(keycloakId);
        if (userProfile != null) {
            userProfile.setWeight(userDetails.getWeight());
            userProfile.setHeight(userDetails.getHeight());
            userProfile.setActivityLevel(userDetails.getActivityLevel());   
            userProfile.setGoal(userDetails.getGoal());
            userProfile.setAllergies(userDetails.getAllergies());
            userProfile.setTDEE(userDetails.getTDEE());
            userRepository.save(userProfile);
        }
    }
    }