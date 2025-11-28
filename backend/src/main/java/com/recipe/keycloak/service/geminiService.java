package com.recipe.keycloak.service;

import com.google.genai.types.GenerateContentResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import com.google.genai.Client;
@Service
@RequiredArgsConstructor
public class geminiService {
  private final Client client;
    public String generateText(String prompt) {
       
    GenerateContentResponse response =
        client.models.generateContent(
            "gemini-2.5-flash",
            prompt,
            null);
        return response.text();
    }
}
