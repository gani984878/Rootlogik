import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpinnerComponent } from './shared/components/spinner/spinner.component';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SpinnerComponent, ToastComponent],
  template: `
    <nav class="navbar">
      <div class="navbar__inner">
        <a href="/" class="navbar__brand">
          <span class="navbar__logo-wrap">
            <span class="navbar__logo">🛣️</span>
          </span>
          <span class="navbar__name">Lanes</span>
        </a>
        <span class="navbar__tagline">Route Management</span>
      </div>
    </nav>

    <main class="main-content">
      <router-outlet />
    </main>

    <app-spinner />
    <app-toast />
  `,
  styles: [`
    .navbar {
      height: 60px;
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(226, 232, 240, 0.8);
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 1px 24px rgba(79,70,229,0.07);
    }

    .navbar__inner {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 32px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .navbar__brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: var(--color-text);
    }

    .navbar__brand:hover {
      text-decoration: none;
    }

    .navbar__logo-wrap {
      width: 34px;
      height: 34px;
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 17px;
      box-shadow: 0 2px 8px rgba(79,70,229,0.3);
    }

    .navbar__name {
      font-size: 17px;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: #1e293b;
    }

    .navbar__tagline {
      font-size: 12px;
      color: var(--color-text-muted);
      font-weight: 500;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      background: var(--color-primary-light);
      color: var(--color-primary);
      padding: 3px 10px;
      border-radius: 20px;
    }

    .main-content {
      min-height: calc(100vh - 60px);
    }
  `]
})
export class AppComponent {}
