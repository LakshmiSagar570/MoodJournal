import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule]
})
export class ForgotPasswordComponent {
  email = '';
  message = '';
  error = '';
  submitted = false;
  loading = false;

  constructor(private http: HttpClient) {}

  onSubmit(): void {
    this.message = '';
    this.error = '';
    if (!this.email) {
      this.error = 'Email is required.';
      return;
    }
    this.submitted = true;
    this.loading = true;

    this.http.post('https://localhost:7133/api/auth/forgot-password', { email: this.email }).subscribe({
      next: () => {
        this.message = 'If the email exists, a reset link has been sent.';
        this.submitted = false;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Something went wrong. Try again.';
        this.submitted = false;
        this.loading = false;
      }
    });
  }
}
