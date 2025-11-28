import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Auth } from '../../services/auth/auth';
import { UpdateUser } from '../../services/auth/update-user';
import { User } from '../../models/fuelmate.types';

@Component({
  selector: 'app-user-settings',
  imports: [],
  templateUrl: './user-settings.html',
  styleUrl: './user-settings.css',
})
export class UserSettings implements OnInit {
  auth = inject(Auth);
  updateUserService = inject(UpdateUser);

  authenticated = false;
  keycloakId = signal('');
  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');
  weight = signal<number | null>(null);
  height = signal<number | null>(null);
  activityLevel = signal<string | null>(null);
  goal = signal<string | null>(null);
  allergies = signal<string[]>([]);
  userProfile = input.required<User>();
  tdee = signal<number | null>(null);
  gender = signal<string | null>(null);
  age = signal<number | null>(null);
  async ngOnInit() {
    this.authenticated = this.auth.authenticated;
    if (this.authenticated) {
      const profile = await this.auth.keycloak.loadUserProfile();
      this.keycloakId.set(this.auth.keycloak.subject || '');
      this.height.set(this.userProfile().height || null);
      this.weight.set(this.userProfile().weight || null);
      this.activityLevel.set(this.userProfile().activityLevel || null);
      this.goal.set(this.userProfile().goal || null);
      this.allergies.set(this.userProfile().allergies || []);
      this.gender.set(this.userProfile().gender || null);
      this.age.set(this.userProfile().age || null);
    }
    console.log('User Settings initialized with:', {
      keycloakId: this.keycloakId(),
    });
  }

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

  onHeightChange(value: string) {
    const numValue = parseFloat(value);
    this.height.set(isNaN(numValue) ? null : numValue);
  }

  onWeightChange(value: string) {
    const numValue = parseFloat(value);
    this.weight.set(isNaN(numValue) ? null : numValue);
  }

  onActivityLevelChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.activityLevel.set(value);
  }

  onGoalChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.goal.set(value);
  }

  onAllergiesChange(value: string) {
    // Split by comma and trim whitespace
    const allergiesArray = value
      .split(',')
      .map((allergy) => allergy.trim())
      .filter((allergy) => allergy.length > 0);
    this.allergies.set(allergiesArray);
  }

  updateProfile() {
    // Clear previous messages
    this.successMessage.set('');
    this.errorMessage.set('');

    // Validate required fields
    if (!this.height() || !this.weight() || !this.activityLevel() || !this.goal()) {
      this.errorMessage.set('Please fill in all required fields.');
      return;
    }

    // Validate positive numbers
    if (this.height()! <= 0 || this.weight()! <= 0) {
      this.errorMessage.set('Height and Weight must be positive numbers.');
      return;
    }

    // Validate keycloakId
    if (!this.keycloakId()) {
      this.errorMessage.set('User not authenticated.');
      return;
    }

    this.isLoading.set(true);

    // Prepare update data
    const updateData: Partial<User> = {
      height: this.height()!,
      weight: this.weight()!,
      activityLevel: this.activityLevel()!,
      goal: this.goal()!,
      allergies: this.allergies(),
      keycloakId: this.keycloakId(),
      tdee: this.calculateTDEE() ?? undefined,
    };

    console.log('Updating profile with:', updateData);

    // Call the update service
    this.updateUserService.updateUser(this.keycloakId(), updateData).subscribe({
      next: (response) => {
        console.log('Profile updated successfully:', response);
        this.successMessage.set('Profile updated successfully!');
        this.isLoading.set(false);
        setTimeout(() => {
          this.successMessage.set('');
        }, 3000);
      },
      error: (error) => {
        console.error('Error updating profile:', error);
        this.errorMessage.set('Failed to update profile. Please try again.');
        this.isLoading.set(false);
      },
    });
  }

  calculateBMR(): number | null {
    if (this.weight() !== undefined && this.height() !== undefined) {
      let bmr: number;
      if (this.gender() === 'MALE') {
        bmr = 10 * this.weight()! + 6.25 * this.height()! - 5 * this.age()! + 5;
      } else {
        bmr = 10 * this.weight()! + 6.25 * this.height()! - 5 * this.age()! - 161;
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
    console.log('Activity Level:', this.activityLevel()); // Debug log

    if (bmr !== null && this.activityLevel()) {
      let activityMultiplier: number;
      switch (this.activityLevel()) {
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
