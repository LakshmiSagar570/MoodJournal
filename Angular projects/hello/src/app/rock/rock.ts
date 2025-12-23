import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rock.html',
  styleUrl: './rock.css'
})
export class Rock {
  resultMessage: string | null = null;
  isPlaying: boolean = false;
  showResult: boolean = false;
  userScore: number = 0;
  computerScore: number = 0;

  play(userChoice: string) {
    this.isPlaying = true;
    this.showResult = false;
    const choices = ['Rock', 'Paper', 'Scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result: string;

    if (userChoice === computerChoice) {
      result = 'Tie!';
    } else if (
      (userChoice === 'Rock' && computerChoice === 'Scissors') ||
      (userChoice === 'Paper' && computerChoice === 'Rock') ||
      (userChoice === 'Scissors' && computerChoice === 'Paper')
    ) {
      result = 'You Win!';
      this.userScore++;
    } else {
      result = 'Computer Wins!';
      this.computerScore++;
    }

    this.resultMessage = `You: ${userChoice}, Computer: ${computerChoice}, ${result}`;
    setTimeout(() => {
      this.showResult = true;
      this.isPlaying = false;
    }, 500);
  }
}