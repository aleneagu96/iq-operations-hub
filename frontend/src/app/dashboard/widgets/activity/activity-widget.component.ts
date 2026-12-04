import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Activity } from '../../../shared/models';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-activity-widget',
  styleUrl: './activity-widget.component.scss',
  templateUrl: './activity-widget.component.html',
})
export class ActivityWidget {
  @Input() activities: Activity[] = [];
  @Input() isLoading = true;
}
