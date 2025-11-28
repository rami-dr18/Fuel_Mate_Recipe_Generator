import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Profile } from '../../models/fuelmate.types';
import Keycloak from 'keycloak-js';
import { UserProfile } from '../../services/user-details/user-profile';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-setup',
  imports: [FormsModule, CommonModule],
  templateUrl: './profile-setup.html',
  styleUrl: './profile-setup.css',
})
export class ProfileSetup implements OnInit {
  private readonly keycloak = inject(Keycloak);
  private readonly profileService = inject(UserProfile);
  private readonly router = inject(Router);

  isLoading = false;
  errorMessage = '';
  allergiesInput = '';

  async ngOnInit() {
    if (this.keycloak?.authenticated) {
      const profile = await this.keycloak.loadUserProfile();
      this.profile.keycloakId = profile.id || '';
    }
  }

  currentStep = 0;
  profile: Partial<Profile> & { keycloakId: string } = {
    keycloakId: '',
    gender: '',
    age: 0,
    weight: 0,
    height: 0,
    activityLevel: '',
    goal: '',
    allergies: [],
    tdee: 0,
  };

  // Activity level options
  activityLevels = [
    { value: 'SEDENTARY', label: 'Sedentary (little or no exercise)' },
    { value: 'LIGHTLY_ACTIVE', label: 'Lightly active (light exercise 1-3 days/week)' },
    { value: 'MODERATELY_ACTIVE', label: 'Moderately active (moderate exercise 3-5 days/week)' },
    { value: 'VERY_ACTIVE', label: 'Very active (hard exercise 6-7 days/week)' },
    { value: 'EXTREMELY_ACTIVE', label: 'Extra active (very hard exercise, physical job)' },
  ];

  // Goal options
  goals = [
    { value: 'WEIGHT_LOSS', label: 'Weight Loss' },
    { value: 'MAINTENANCE', label: 'Maintenance' },
    { value: 'WEIGHT_GAIN', label: 'Weight Gain' },
    { value: 'MUSCLE_GAIN', label: 'Muscle Gain' },
  ];

  // Add allergy from input field
  addAllergy() {
    if (this.allergiesInput.trim()) {
      // Split by comma and trim each item
      const newAllergies = this.allergiesInput
        .split(',')
        .map((allergy) => allergy.trim())
        .filter((allergy) => allergy.length > 0);

      // Add unique allergies
      newAllergies.forEach((allergy) => {
        if (!this.profile.allergies?.includes(allergy)) {
          this.profile.allergies = [...(this.profile.allergies || []), allergy];
        }
      });

      // Clear input
      this.allergiesInput = '';
    }
  }

  // Remove allergy from list
  removeAllergy(index: number) {
    this.profile.allergies = this.profile.allergies?.filter((_, i) => i !== index) || [];
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  saveProfile() {
    if (!this.validateProfile()) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Calculate TDEE before sending
    const tdee = this.calculateTDEE();
    console.log('Calculated TDEE:', tdee); // Debug log
    this.profile.tdee = tdee !== null ? tdee : undefined;

    console.log('Profile being sent:', this.profile); // Debug log

    this.profileService.saveProfile(this.profile as Profile).subscribe({
      next: () => {
        console.log('Profile saved successfully');
        this.isLoading = false;
        this.router.navigate(['/home']);
      },
      error: (error) => {
        console.error('Error saving profile:', error);
        this.errorMessage = 'Failed to save profile. Please try again.';
        this.isLoading = false;
      },
    });
  }

  validateProfile(): boolean {
    switch (this.currentStep) {
      case 0: // Personal
        return (
          this.profile.gender !== undefined &&
          this.profile.gender !== null &&
          this.profile.age !== undefined &&
          this.profile.age !== null &&
          this.profile.age > 0
        );
      case 1: // Body
        return (
          this.profile.height !== undefined &&
          this.profile.height !== null &&
          this.profile.height > 0 &&
          this.profile.weight !== undefined &&
          this.profile.weight !== null &&
          this.profile.weight > 0
        );
      case 2: // Activity
        return this.profile.activityLevel !== undefined && this.profile.activityLevel !== null;
      case 3: // Goals
        return this.profile.goal !== undefined && this.profile.goal !== null;
      default:
        return false;
    }
  }
  //calculate BMR : Basal Metabolic Rate
  calculateBMR(): number | null {
    if (
      this.profile.weight !== undefined &&
      this.profile.height !== undefined &&
      this.profile.age !== undefined &&
      this.profile.gender !== undefined
    ) {
      let bmr: number;
      if (this.profile.gender === 'MALE') {
        bmr = 10 * this.profile.weight + 6.25 * this.profile.height - 5 * this.profile.age + 5;
      } else {
        bmr = 10 * this.profile.weight + 6.25 * this.profile.height - 5 * this.profile.age - 161;
      }
      console.log('Calculated BMR:', bmr); // Debug log
      return bmr;
    }
    return null;
  }

  //Total Daily Energy Expenditure (TDEE)
  calculateTDEE(): number | null {
    const bmr = this.calculateBMR();
    console.log('BMR for TDEE calculation:', bmr); // Debug log
    console.log('Activity Level:', this.profile.activityLevel); // Debug log

    if (bmr !== null && this.profile.activityLevel) {
      let activityMultiplier: number;
      switch (this.profile.activityLevel) {
        case 'SEDENTARY':
          activityMultiplier = 1.2;
          break;
        case 'LIGHTLY_ACTIVE':
          activityMultiplier = 1.375;
          break;
        case 'MODERATELY_ACTIVE':
          activityMultiplier = 1.55;
          break;
        case 'VERY_ACTIVE':
          activityMultiplier = 1.725;
          break;
        case 'EXTREMELY_ACTIVE':
          activityMultiplier = 1.9;
          break;
        default:
          activityMultiplier = 1.0;
      }
      const tdee = bmr * activityMultiplier;
      console.log('Activity Multiplier:', activityMultiplier); // Debug log
      console.log('Calculated TDEE:', tdee); // Debug log
      return tdee;
    }
    return null;
  }
}
