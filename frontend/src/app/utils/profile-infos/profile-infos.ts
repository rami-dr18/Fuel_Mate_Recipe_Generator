import { Component, input, OnInit } from '@angular/core';
import { User } from '../../models/fuelmate.types';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-infos',
  imports: [CommonModule],
  templateUrl: './profile-infos.html',
  styleUrl: './profile-infos.css',
})
export class ProfileInfos implements OnInit {
  userProfile = input.required<User>();

  // Activity level options"
  activityLevels = [
    { value: 'SEDENTARY', label: 'Sedentary (little or no exercise)' },
    { value: 'LIGHTLY_ACTIVE', label: 'Lightly active (light exercise 1-3 days/week)' },
    { value: 'MODERATELY_ACTIVE', label: 'Moderately active (moderate exercise 3-5 days/week)' },
    { value: 'VERY_ACTIVE', label: 'Very active (hard exercise 6-7 days/week)' },
    { value: 'EXTREMELY_ACTIVE', label: 'Extra active (very hard exercise, physical job)' },
  ];

  // Goal options
  goals = [
    { value: 'WEIGHT_LOSS', label: 'Lose Weight (Calorie Deficit & Fat Reduction)' },
    { value: 'MAINTENANCE', label: 'Maintain Weight (Balanced Diet & Stable Routine)' },
    { value: 'WEIGHT_GAIN', label: 'Gain Weight (Healthy Surplus & Strength Focus)' },
    { value: 'MUSCLE_GAIN', label: 'Build Muscle (High Protein & Progressive Training)' },
  ];
  getActivityLabel(value: string): string {
    const level = this.activityLevels.find((a) => a.value === value);
    return level ? level.label : value;
  }
  getGoalLabel(value: string): string {
    const goal = this.goals.find((g) => g.value === value);
    return goal ? goal.label : value;
  }
  async ngOnInit() {
    await this.userProfile();
  }
}
