import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-uno',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './uno.html',
  styleUrls: ['./uno.css']
})
export class Uno {
  predictedCard: string | null = null;
  cardText: string = 'None';
  cardBackground: string = '#e5e7eb';
  cardColor: string = '#1e1b4b';
  isPredicting: boolean = false;
  showResult: boolean = false;

  predictCard() {
    this.isPredicting = true;
    this.showResult = false;
    const colors = ['Red', 'Blue', 'Green', 'Yellow'];
    const types = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Skip', 'Reverse', 'Draw Two', 'Wild', 'Draw Four'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    
    this.cardText = type === 'Wild' || type === 'Draw Four' ? type : `${color} ${type}`;
    this.predictedCard = this.cardText;
    this.cardBackground = type === 'Wild' || type === 'Draw Four' ? '#1e1b4b' : 
      color === 'Red' ? '#f87171' : color === 'Blue' ? '#60a5fa' : 
      color === 'Green' ? '#34d399' : '#facc15';
    this.cardColor = type === 'Wild' || type === 'Draw Four' ? '#e5e7eb' : '#1e1b4b';

    setTimeout(() => {
      this.showResult = true;
      this.isPredicting = false;
    }, 500);
  }
}