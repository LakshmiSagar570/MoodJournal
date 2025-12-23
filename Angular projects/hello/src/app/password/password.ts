import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './password.html',
  styleUrl: './password.css'
})
export class Password {
  length: number | null = null;
  resultMessage: string | null = null;
  isGenerating: boolean = false;
  showResult: boolean = false;

  generatePassword() {
    this.isGenerating = true;
    this.showResult = false;
    if (this.length === null || isNaN(this.length) || this.length < 4 || this.length > 50) {
      this.resultMessage = 'Please enter a length between 4 and 50.';
      this.showResult = true;
      this.isGenerating = false;
      return;
    }
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < this.length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.resultMessage = password;
    setTimeout(() => {
      this.showResult = true;
      this.isGenerating = false;
    }, 500);
  }
}