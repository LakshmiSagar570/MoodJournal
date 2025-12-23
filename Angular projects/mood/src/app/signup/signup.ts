import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgClass, CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, NgClass, CommonModule]
})
export class SignupComponent {
  name = '';
  username = ''; // this maps to email
  password = '';
  confirmPassword = '';
  errorMessage = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  isVisible(): boolean {
    return true; // for animation or visibility toggles
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.name || !this.username || !this.password || !this.confirmPassword) {
      this.errorMessage = 'All fields are required.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.loading = true;
    this.auth.register({
      Name: this.name,
      email: this.username,
      password: this.password
    }).subscribe({
      next: () => {
        this.errorMessage = '';
        this.loading = false;
        // Show UI notification instead of alert
        // e.g., use a toast service or component
        this.router.navigate(['/']); // Redirect to login
      },
      error: (err) => {
        console.error('Signup error:', err);
        this.errorMessage = err.error?.message || 'Signup failed. Please try again.';
        this.loading = false;
      }
    });
  }
}