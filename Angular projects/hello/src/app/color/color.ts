import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-color',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './color.html',
  styleUrl: './color.css'
})
export class Color {
  selectedColor: string = '#e5e7eb';
  hexCode: string | null = null;
  isPicking: boolean = false;
  showResult: boolean = false;

  pickColor() {
    this.isPicking = true;
    this.showResult = false;
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    this.selectedColor = randomColor;
    this.hexCode = randomColor.toUpperCase();
    setTimeout(() => {
      this.showResult = true;
      this.isPicking = false;
    }, 500);
  }
}