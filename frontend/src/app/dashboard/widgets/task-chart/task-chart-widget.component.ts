import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { DashboardData } from '../../../shared/models';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-task-chart-widget',
  styleUrl: './task-chart-widget.component.scss',
  templateUrl: './task-chart-widget.component.html',
})
export class TaskChartWidget {
  @Input() dashboard: DashboardData | null = null;
  @Input() period = 'week';
  @Output() periodChange = new EventEmitter<string>();

  get chartData() {
    if (!this.dashboard) {
      return [];
    }

    return this.period === 'month' ? this.dashboard.monthlyTasks : this.dashboard.weeklyTasks;
  }

  get completedTotal(): number {
    return this.chartData.reduce((total, point) => total + point.completed, 0);
  }

  get chartTicks(): number[] {
    const largestDay = Math.max(
      ...this.chartData.map((point) => point.completed + point.pending),
      1,
    );
    return [1, 0.75, 0.5, 0.25].map((fraction) => Math.round(largestDay * fraction));
  }

  chartHeight(value: number): number {
    const largestDay = Math.max(
      ...this.chartData.map((point) => point.completed + point.pending),
      1,
    );
    return (value / largestDay) * 144;
  }
}
