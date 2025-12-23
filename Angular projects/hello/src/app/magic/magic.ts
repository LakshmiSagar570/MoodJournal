import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-magic',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './magic.html',
  styleUrl: './magic.css'
})
export class Magic {
  answer: string | null = null;
  isShaking: boolean = false;
  showResult: boolean = false;

  shake() {
    this.isShaking = true;
    this.showResult = false;
    const answers = [
      'It is certain', 'It is decidedly so', 'Without a doubt', 'Yes definitely', 'You may rely on it',
      'As I see it, yes', 'Most likely', 'Outlook good', 'Yes', 'Signs point to yes',
      'Reply hazy, try again', 'Ask again later', 'Better not tell you now', 'Cannot predict now', 'Concentrate and ask again',
      'Don\'t count on it', 'My reply is no', 'My sources say no', 'Outlook not so good', 'Very doubtful'
    ];
    this.answer = answers[Math.floor(Math.random() * answers.length)];
    setTimeout(() => {
      this.showResult = true;
      this.isShaking = false;
    }, 500);
  }
}