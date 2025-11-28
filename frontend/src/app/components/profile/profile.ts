import { Component, inject, OnInit, output, signal } from '@angular/core';
import Keycloak from 'keycloak-js';
import { UserProfile } from '../../services/user-details/user-profile';
import { Profile as ProfileInterface, User } from '../../models/fuelmate.types';
import { ProfileInfos } from '../../utils/profile-infos/profile-infos';
import { RouterLink } from '@angular/router';
import { UserSettings } from '../../utils/user-settings/user-settings';
import { SavedRecipe } from '../../utils/saved-recipe/saved-recipe';

@Component({
  selector: 'app-profile',
  imports: [ProfileInfos, RouterLink, UserSettings, SavedRecipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private readonly keycloak = inject(Keycloak);
  private readonly profileService = inject(UserProfile);
  activeSection = signal<string>('personal');
  userProfile = signal<User>({
    name: '',
    email: '',
    username: '',
    gender: undefined,
    age: 0,
    height: 0,
    weight: 0,
    activityLevel: '',
    goal: '',
    allergies: [],
    keycloakId: '',
    tdee: 0,
  });

  async ngOnInit() {
    await this.loadUserProfile();
  }

  // Extract profile loading logic to a separate method
  async loadUserProfile() {
    let keycloakData: Partial<User> = {};
    if (this.keycloak?.authenticated) {
      const profile = await this.keycloak.loadUserProfile();
      keycloakData = {
        name: `${this.capitalizeFirstLetter(profile.firstName)} ${this.capitalizeFirstLetter(
          profile.lastName
        )}`.trim(),
        email: profile.email,
        username: profile.username,
      };
    }

    // Then load backend profile data
    this.profileService.getUserDetails(this.keycloak.subject || '').subscribe({
      next: (data) => {
        console.log('Backend data:', data); // Debug log

        // Update signal with all data at once using set()
        this.userProfile.set({
          ...keycloakData,
          gender: data.gender,
          age: data.age,
          height: data.height,
          weight: data.weight,
          activityLevel: data.activityLevel,
          goal: data.goal,
          allergies: data.allergies,
          keycloakId: data.keycloakId,
          tdee: data.tdee,
        } as User);

        console.log('Updated userProfile:', this.userProfile()); // Debug log
      },
      error: (error) => {
        console.error('Error loading user profile:', error);
      },
    });
  }

  setActiveSection(section: string) {
    this.activeSection.set(section);
    // Refresh user data when switching sections
    this.loadUserProfile();
  }

  // Method to be called after successful update from UserSettings
  onProfileUpdated() {
    console.log('Profile updated, refreshing data...');
    this.loadUserProfile();
  }

  capitalizeFirstLetter(str: string | undefined): string {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
}
