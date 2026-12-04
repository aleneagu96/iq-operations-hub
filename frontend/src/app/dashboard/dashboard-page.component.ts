import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { OperationsApiService } from '../operations-api.service';
import { ProjectProgressWidget } from '../shared/components/project-progress/project-progress-widget.component';
import type { DashboardData } from '../shared/models';
import { ActivityWidget } from './widgets/activity/activity-widget.component';
import { MetricsWidget } from './widgets/metrics/metrics-widget.component';
import { TaskChartWidget } from './widgets/task-chart/task-chart-widget.component';
import { TeamWorkloadWidget } from './widgets/team-workload/team-workload-widget.component';

@Component({
  imports: [
    ActivityWidget,
    MetricsWidget,
    ProjectProgressWidget,
    TaskChartWidget,
    TeamWorkloadWidget,
  ],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.component.scss',
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPage implements OnInit {
  private readonly operationsApi = inject(OperationsApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  dashboard: DashboardData | null = null;
  errorMessage = '';
  isLoading = true;
  period = 'week';

  get todayLabel(): string {
    return new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'long',
      weekday: 'long',
      year: 'numeric',
    })
      .format(new Date())
      .toUpperCase();
  }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.operationsApi.getDashboard(this.period).subscribe({
      next: (dashboard) => {
        this.dashboard = dashboard;
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'We could not load your workspace. Please try again.';
        this.isLoading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  setPeriod(period: string): void {
    this.period = period;
    this.loadDashboard();
  }
}
