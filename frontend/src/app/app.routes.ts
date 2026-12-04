import { Routes } from '@angular/router';
import { AppShell } from './app-shell/app-shell.component';
import { DashboardPage } from './dashboard/dashboard-page.component';
import { MyTasksPage } from './tasks/my-tasks-page.component';
import { ProjectsPage } from './projects/projects-page.component';
import { TeamPage } from './team/team-page.component';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPage, data: { title: 'Dashboard' } },
      { path: 'projects', component: ProjectsPage, data: { title: 'Projects' } },
      { path: 'tasks', component: MyTasksPage, data: { title: 'My tasks' } },
      { path: 'team', component: TeamPage, data: { title: 'Team' } },
      { path: '**', redirectTo: 'dashboard' },
    ],
  },
];
