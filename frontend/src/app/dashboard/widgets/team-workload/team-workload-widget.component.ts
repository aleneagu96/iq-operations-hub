import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { TeamWorkload } from '../../../shared/models';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-team-workload-widget',
  styleUrl: './team-workload-widget.component.scss',
  templateUrl: './team-workload-widget.component.html',
})
export class TeamWorkloadWidget {
  @Input() workload: TeamWorkload | null = null;
}
