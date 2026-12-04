import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { DashboardData, ProjectProgress, TaskItem, TeamMember } from './shared/models';

@Injectable({ providedIn: 'root' })
export class OperationsApiService {
  private readonly http = inject(HttpClient);

  getDashboard(period: string): Observable<DashboardData> {
    const params = new HttpParams().set('period', period);
    return this.http.get<DashboardData>('/api/dashboard', { params });
  }

  getProjects(): Observable<ProjectProgress[]> {
    return this.http.get<ProjectProgress[]>('/api/projects');
  }

  getMyTasks(status?: string): Observable<TaskItem[]> {
    let params = new HttpParams().set('assignee', 'me');

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<TaskItem[]>('/api/tasks', { params });
  }

  getTeam(): Observable<TeamMember[]> {
    return this.http.get<TeamMember[]>('/api/team');
  }
}
