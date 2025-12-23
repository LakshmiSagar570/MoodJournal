import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for ngModel

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team.html',
  styleUrl: './team.css'
})
export class Team {
  namesInput: string = '';
  teamCount: number = 2;
  teams: string[][] = [];
  maxTeams: number = 2; // New property for max teams

  // Update maxTeams whenever namesInput changes
  updateMaxTeams() {
    const names = this.namesInput.split(',').map(name => name.trim()).filter(name => name.length > 0);
    this.maxTeams = names.length > 0 ? names.length : 2;
  }

  generateTeams() {
    const names = this.namesInput.split(',').map(name => name.trim()).filter(name => name.length > 0);
    if (names.length < 2 || this.teamCount < 2 || this.teamCount > this.maxTeams) {
      this.teams = [['Invalid input: Need at least 2 names and 2 teams, with teams not exceeding names.']];
      return;
    }

    // Fisher-Yates shuffle
    for (let i = names.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [names[i], names[j]] = [names[j], names[i]];
    }

    // Distribute into teams
    this.teams = Array.from({ length: this.teamCount }, () => []);
    names.forEach((name, index) => {
      const teamIndex = index % this.teamCount;
      this.teams[teamIndex].push(name);
    });
  }
}