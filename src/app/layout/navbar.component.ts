import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="nav">
      <span class="logo">Task Manager</span>
      <a routerLink="/dashboard">Dashboard</a>
      <a routerLink="/kanban">Kanban</a>
      <a routerLink="/table">Table</a>
    </nav>
  `,
  styles: [`
    .nav {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 12px 20px;
      background: #1976d2;
      color: white;
    }
    .nav a {
      color: white;
      text-decoration: none;
      font-weight: 500;
    }
    .logo {
      font-weight: bold;
      margin-right: auto;
    }
  `]
})
export class NavbarComponent { }
