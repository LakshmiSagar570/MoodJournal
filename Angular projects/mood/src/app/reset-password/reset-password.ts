import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule]
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  password = '';
  confirmPassword = '';
  message = '';
  error = '';
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.token) {
      this.error = 'Invalid or missing reset token.';
    }
  }

  onSubmit(): void {
    this.message = '';
    this.error = '';
    if (!this.password || !this.confirmPassword) {
      this.error = 'Please fill in all password fields.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }
    this.loading = true;

    this.http.post('http://localhost:5136/api/auth/reset-password', {
      token: this.token,
      newPassword: this.password
    }).subscribe({
      next: () => {
        this.message = '✅ Password reset successful! Redirecting...';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/']), 2000);
      },
      error: err => {
        this.error = err.error?.message || 'Reset failed. Try again.';
        this.loading = false;
      }
    });
  }
}
