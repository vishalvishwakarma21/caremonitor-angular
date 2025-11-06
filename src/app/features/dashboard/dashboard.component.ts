import { Component,OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-layout">
      <!-- 🟦 Sidebar -->
      <aside class="sidebar">
        <div class="brand">
          <mat-icon class="brand-icon">monitor_heart</mat-icon>
          <h2>CareMonitor</h2>
        </div>

        <nav class="nav-links">
          <button mat-button routerLink="/dashboard" class="active">
            <mat-icon>dashboard</mat-icon> Dashboard
          </button>
          <button mat-button routerLink="/items">
            <mat-icon>inventory_2</mat-icon> Items
          </button>
          <button mat-button disabled>
            <mat-icon>bar_chart</mat-icon> Reports
          </button>
        </nav>

        <div class="logout-section">
          <button mat-stroked-button color="warn" (click)="logout()">
            <mat-icon>logout</mat-icon>&nbsp;Logout
          </button>
        </div>
      </aside>

      <!-- 🟩 Main Content -->
      <main class="main-content">
        <div class="header">
          <h2>👋 Hello, {{ userEmail }}</h2>
          <p class="subtext">Welcome back to your dashboard overview</p>
        </div>

        <!-- Quick Stats -->
        <div class="stats-grid">
          <mat-card class="stat-card" *ngFor="let stat of stats">
            <mat-icon [color]="stat.color" class="stat-icon">{{ stat.icon }}</mat-icon>
            <div>
              <h3>{{ stat.label }}</h3>
              <p>{{ stat.value }}</p>
            </div>
          </mat-card>
        </div>

        <!-- Action Cards -->
        <div class="action-grid">
          <mat-card class="action-card">
            <h3>Manage Items</h3>
            <p>View and manage your inventory items.</p>
            <button mat-raised-button color="primary" routerLink="/items">
              <mat-icon>inventory_2</mat-icon>&nbsp; Go to Items
            </button>
          </mat-card>

          <mat-card class="action-card">
            <h3>Reports</h3>
            <p>Analyze performance and usage insights.</p>
            <button mat-stroked-button color="accent" disabled>
              <mat-icon>bar_chart</mat-icon>&nbsp; Coming Soon
            </button>
          </mat-card>
        </div>
      </main>
    </div>
  `,
  styles: [`
    /* Layout */
    .dashboard-layout {
      display: flex;
      height: 100vh;
      background: #f5f7fb;
      overflow: hidden;
    }

    /* Sidebar */
    .sidebar {
      width: 240px;
      background: #1976d2;
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 1rem;
    }

    .brand {
      text-align: center;
      margin-bottom: 2rem;
    }

    .brand-icon {
      font-size: 40px;
      color: #fff;
    }

    .brand h2 {
      margin-top: 0.5rem;
      font-weight: 600;
    }

    .nav-links {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .nav-links button {
      color: white;
      justify-content: flex-start;
      text-transform: none;
      font-size: 15px;
      border-radius: 8px;
    }

    .nav-links button.active,
    .nav-links button:hover {
      background: rgba(255,255,255,0.15);
    }

    .logout-section {
      text-align: center;
      margin-top: auto;
    }

    /* Main Content */
    .main-content {
      flex: 1;
      padding: 2rem 3rem;
      overflow-y: auto;
    }

    .header h2 {
      color: #1976d2;
      font-weight: 600;
    }

    .subtext {
      color: #666;
      margin-bottom: 1.5rem;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      border-radius: 10px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.1);
      background: white;
      transition: transform 0.2s ease;
    }

    .stat-card:hover {
      transform: translateY(-4px);
    }

    .stat-icon {
      font-size: 36px;
    }

    /* Action Grid */
    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.5rem;
    }

    .action-card {
      padding: 1.5rem;
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transition: 0.2s;
    }

    .action-card:hover {
      transform: translateY(-4px);
    }

    .action-card h3 {
      color: #1976d2;
      margin-bottom: 0.5rem;
    }

    .action-card p {
      color: #666;
      margin-bottom: 1rem;
    }
      .stat-icon[_ngcontent-ng-c3467512013] {
    font-size: 26px;
}
  `]
})


export class DashboardComponent implements OnInit {
  userEmail: string = '';
  lastLogin: string = '';
  stats = [
    { label: 'Items Added', value: '12', icon: 'assignment', color: 'primary' },
    { label: 'Active Users', value: '5', icon: 'people', color: 'accent' },
    { label: 'Last Login', value: '', icon: 'schedule', color: 'warn' }
  ];

  constructor(private cookies: CookieService, private router: Router) {}

  ngOnInit(): void {
    this.userEmail = this.cookies.get('user_email') || 'Guest';

    const now = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
    this.lastLogin = now;
    this.stats[2].value = now;
  }

  logout(): void {
    this.cookies.delete('auth_token', '/');
    this.cookies.delete('user_email', '/');
    this.router.navigate(['/login']);
  }
}

