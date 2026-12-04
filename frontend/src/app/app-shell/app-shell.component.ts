import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-shell',
  styleUrl: './app-shell.component.scss',
  templateUrl: './app-shell.component.html',
})
export class AppShell {
  private readonly router = inject(Router);

  get pageTitle(): string {
    const path = this.router.url.split('?')[0];

    switch (path) {
      case '/projects':
        return 'Projects';
      case '/tasks':
        return 'My tasks';
      case '/team':
        return 'Team';
      default:
        return 'Dashboard';
    }
  }
}
