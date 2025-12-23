import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-coin',
  standalone: true,
  imports: [CommonModule, NgClass, RouterModule],
  templateUrl: './coin.html',
  styleUrls: ['./coin.css'],
})
export class CoinComponent {
  title: string = 'Coin Flip Game';
  headsCount: number = 0;
  tailsCount: number = 0;
  totalFlips: number = 0;
  result: string = '';
  isFlipping: boolean = false;

  flipCoin(): void {
    if (this.isFlipping) return;

    this.isFlipping = true;
    setTimeout(() => {
      const isHeads: boolean = Math.random() < 0.5;
      this.result = isHeads ? 'HEADS' : 'TAILS';
      isHeads ? this.headsCount++ : this.tailsCount++;
      this.totalFlips++;
      this.isFlipping = false;
    }, 1200); // Match longer animation duration
  }
}