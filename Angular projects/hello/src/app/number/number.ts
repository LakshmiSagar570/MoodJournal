import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-number',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './number.html',
  styleUrl: './number.css'
})
export class Number {
  startNumber: number | null = null;
  rangeLimit: number | null = null;
  resultMessage: string | null = null;
  isCalculating: boolean = false;
  showResult: boolean = false;

  calculateDoubling() {
    this.isCalculating = true;
    this.showResult = false;
    this.resultMessage = null;

    if (
      this.startNumber === null ||
      this.rangeLimit === null ||
      isNaN(this.startNumber) ||
      isNaN(this.rangeLimit) ||
      this.startNumber <= 0 ||
      this.rangeLimit <= this.startNumber
    ) {
      this.resultMessage = 'Please enter a valid positive number and a limit greater than the number.';
      this.showResult = true;
      this.isCalculating = false;
      return;
    }

    let current = this.startNumber;
    let count = 0;
    while (current <= this.rangeLimit) {
      current *= 2;
      count++;
    }

    this.resultMessage = `Double ${this.startNumber} for ${count} times to get ${current} (exceeds ${this.rangeLimit}).`;
    setTimeout(() => {
      this.showResult = true;
      this.isCalculating = false;
    }, 500);
  }
}