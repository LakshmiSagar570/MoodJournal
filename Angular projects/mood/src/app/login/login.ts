import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../services/auth';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage = '';
  loading = false;
  private visible = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {
    setTimeout(() => this.visible = true, 100);
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      if (this.loginForm.get('email')?.invalid) {
        this.errorMessage = 'Please enter a valid email address.';
      } else if (this.loginForm.get('password')?.invalid) {
        this.errorMessage = 'Password must be at least 6 characters.';
      } else {
        this.errorMessage = 'Please fill all required fields.';
      }
      this.loginForm.markAllAsTouched();
      console.log('LoginComponent: Form invalid:', this.loginForm.errors);
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    this.auth.login({ email, password }).subscribe({
      next: (response) => {
        console.log('LoginComponent: Response:', response);
        const token = response.token;
        if (token) {
          this.auth.setToken(token);
          console.log('LoginComponent: Navigating to /main');
          this.router.navigate(['/main']).then(success => {
            if (!success) {
              console.error('LoginComponent: Navigation to /main failed');
              this.errorMessage = 'Navigation failed. Please try again.';
              this.loading = false;
            }
          }).catch(err => {
            console.error('LoginComponent: Navigation error:', err);
            this.errorMessage = 'Navigation failed. Please try again.';
            this.loading = false;
          });
        } else {
          this.errorMessage = 'No token received from server.';
          console.error('LoginComponent: No token in response:', response);
          this.loading = false;
        }
      },
      error: (err: HttpErrorResponse) => {
        console.error('LoginComponent: Error:', err);
        this.errorMessage = err.error?.message || 'Login failed. Please check credentials.';
        this.loading = false;
      }
    });
  }

  isVisible(): boolean {
    return this.visible;
  }

  isLoading(): boolean {
    return this.loading;
  }

  loginError(): string | null {
    return this.errorMessage || null;
  }
}
