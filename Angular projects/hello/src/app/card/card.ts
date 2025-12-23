// card.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class CardComponent {
  cardResult: { rank: string; suit: string } | null = null;
  suits = ['♠', '♥', '♦', '♣'];
  ranks = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'];

  drawCard() {
    const suit = this.suits[Math.floor(Math.random() * 4)];
    const rank = this.ranks[Math.floor(Math.random() * 13)];
    this.cardResult = { rank, suit };
  }

  ngOnInit() {
    this.drawCard(); // Draw a card on initialization
  }
}