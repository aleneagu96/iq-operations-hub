import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { DashboardData } from '../../../shared/models';

@Component({
  imports: [CommonModule],
  selector: 'app-metrics-widget',
  styleUrl: './metrics-widget.component.scss',
  templateUrl: './metrics-widget.component.html',
})
export class MetricsWidget {
  @Input() dashboard: DashboardData | null = null;
  @Input() isLoading = true;
}
