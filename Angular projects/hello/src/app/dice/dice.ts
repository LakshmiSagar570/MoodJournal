import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dice',
  standalone: true,
  imports: [CommonModule], // For *ngIf and other directives
  templateUrl: './dice.html',
  styleUrl: './dice.css'
})
export class DiceComponent {
  result = 0; // To store the dice roll result (1-6)

  rollDice() {
    this.result = Math.floor(Math.random() * 6) + 1; // Generate random number between 1 and 6
  }
}