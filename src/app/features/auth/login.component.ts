import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <div class="logo-area">
          <mat-icon class="logo-icon">favorite</mat-icon>
          <h2>Welcome Back 👋</h2>
          <p class="subtitle">Sign in to continue to CareMonitor</p>
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" autocomplete="off">
          <mat-form-field appearance="outline" class="input-field">
            <mat-label>Email address</mat-label>
            <input
              matInput
              type="email"
              required
              name="email"
              [(ngModel)]="email"
              autocomplete="off"
            />
            <mat-icon matSuffix>mail_outline</mat-icon>
          </mat-form-field>

          <mat-form-field appearance="outline" class="input-field">
            <mat-label>Password</mat-label>
            <input
              matInput
              type="password"
              required
              name="password"
              [(ngModel)]="password"
              autocomplete="off"
            />
            <mat-icon matSuffix>lock_outline</mat-icon>
          </mat-form-field>

          <button
            mat-raised-button
            color="primary"
            class="login-btn"
            [disabled]="loginForm.invalid"
          >
            <mat-icon>login</mat-icon>
            &nbsp; Login
          </button>
        </form>

        <p class="footer">© 2025 CareMonitor | All Rights Reserved</p>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #1976d2, #42a5f5);
    }

    .login-card {
      width: 400px;
      padding: 2.5rem 2rem;
      text-align: center;
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;
    }

    .login-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.25);
    }

    .logo-area {
      margin-bottom: 1.5rem;
    }
      input#mat-input-0 {
    margin: 5%;
}
      input#mat-input-1 {
    margin: 5%;
}
    .logo-icon {
      color: #1976d2;
      font-size: 40px;
      margin-bottom: 0.25rem;
    }

    h2 {
      margin: 0;
      color: #1976d2;
      font-weight: 600;
      font-size: 1.6rem;
    }

    .subtitle {
      color: #666;
      font-size: 0.95rem;
      margin-bottom: 1.8rem;
    }

    .input-field {
      width: 100%;
      margin-bottom: 1rem;
    }

    .login-btn {
      width: 100%;
      margin-top: 0.5rem;
      font-size: 1rem;
      padding: 0.75rem;
      border-radius: 8px;
      background: linear-gradient(to right, #1976d2, #42a5f5);
      color: white;
      font-weight: 500;
      letter-spacing: 0.5px;
    }

    .login-btn:hover {
      opacity: 0.9;
    }

    .footer {
      margin-top: 2rem;
      font-size: 0.8rem;
      color: #888;
    }

    mat-icon {
      vertical-align: middle;
    }
      .mat-form-field-appearance-outline .mat-form-field-outline {
  color: rgba(25, 118, 210, 0.3);
}

.mat-form-field-appearance-outline.mat-focused .mat-form-field-outline-thick {
  color: #1976d2;
}

.mat-form-field {
  margin-bottom: 1.2rem;
}

input.mat-input-element {
  padding: 0.5rem 0;
}

  `]
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) { }



  onSubmit() {
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        if (res?.token) {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => console.error('Login failed:', err)
    });
  }
}
