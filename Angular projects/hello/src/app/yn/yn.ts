import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-yn',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './yn.html',
  styleUrl: './yn.css'
})
export class Yn {
  decision: string | null = null;
  isDeciding: boolean = false;
  showResult: boolean = false;

  decide() {
    this.isDeciding = true;
    this.showResult = false;
    this.decision = Math.random() < 0.5 ? 'Yes' : 'No';
    setTimeout(() => {
      this.showResult = true;
      this.isDeciding = false;
    }, 500);
  }
}