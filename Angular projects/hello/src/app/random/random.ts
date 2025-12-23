import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class Random {
  min: number | null = null;
  max: number | null = null;
  resultMessage: string | null = null;
  isGenerating: boolean = false;
  showResult: boolean = false;

  generateNumber() {
    this.isGenerating = true;
    this.showResult = false;
    if (
      this.min === null ||
      this.max === null ||
      isNaN(this.min) ||
      isNaN(this.max) ||
      this.min >= this.max
    ) {
      this.resultMessage = 'Please enter valid numbers with Min < Max.';
      this.showResult = true;
      this.isGenerating = false;
      return;
    }
    const number = Math.floor(Math.random() * (this.max - this.min + 1)) + this.min;
    this.resultMessage = `Random Number: ${number}`;
    setTimeout(() => {
      this.showResult = true;
      this.isGenerating = false;
    }, 500);
  }
}