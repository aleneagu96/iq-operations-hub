import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { ProjectProgress } from '../../models';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-project-progress-widget',
  styleUrl: './project-progress-widget.component.scss',
  templateUrl: './project-progress-widget.component.html',
})
export class ProjectProgressWidget {
  @Input() projects: ProjectProgress[] = [];
  @Input() isLoading = true;
  @Input() showViewAll = true;

  memberColor(initials: string): string {
    switch (initials) {
      case 'OR':
        return 'violet';
      case 'PB':
        return 'blue';
      case 'LS':
        return 'orange';
      case 'DW':
        return 'pink';
      default:
        return 'green';
    }
  }
}
