import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { firstValueFrom } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { DashboardLayoutState, SetDashboardWidgetOrder } from './dashboard/dashboard-layout.state';
import type { DashboardData, TaskItem } from './shared/models';

const dashboard: DashboardData = {
  activeProjects: { total: 4, change: 12 },
  tasks: { completed: 18, pending: 6, change: 8 },
  teamWorkload: {
    assigned: 3,
    capacity: 8,
    members: [
      {
        name: 'Olivia Rhye',
        role: 'Designer',
        initials: 'OR',
        assignedTasks: 3,
        completedTasks: 2,
        color: 'violet',
      },
    ],
  },
  weeklyTasks: [{ label: 'Mon', completed: 4, pending: 2 }],
  monthlyTasks: [
    { label: 'Week 1', completed: 8, pending: 4 },
    { label: 'Week 2', completed: 10, pending: 3 },
    { label: 'Week 3', completed: 6, pending: 2 },
    { label: 'Week 4', completed: 9, pending: 5 },
    { label: 'Week 5', completed: 3, pending: 1 },
  ],
  projectProgress: [],
  recentActivity: [
    {
      person: 'Olivia Rhye',
      initials: 'OR',
      action: 'completed a task in',
      target: 'Website redesign',
      time: '10 min ago',
      color: 'violet',
    },
  ],
};

describe('App', () => {
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideStore([DashboardLayoutState]),
      ],
    }).compileComponents();
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('updates dashboard widget order through NGXS', async () => {
    const store = TestBed.inject(Store);

    await firstValueFrom(
      store.dispatch(
        new SetDashboardWidgetOrder('leftColumn', ['projectProgress', 'taskChart']),
      ),
    );

    expect(store.selectSnapshot(DashboardLayoutState.leftColumn)).toEqual([
      'projectProgress',
      'taskChart',
    ]);
  });

  it('loads dashboard data', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
    httpTestingController.expectOne('/api/dashboard?period=week').flush(dashboard);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1')?.textContent).toContain(
      'Good morning, Jordan',
    );
    expect(fixture.nativeElement.textContent).toContain('Website redesign');
  });

  it('shows a retryable message when the dashboard request fails', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    fixture.detectChanges();
    httpTestingController.expectOne('/api/dashboard?period=week').error(new ProgressEvent('error'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'We could not load your workspace',
    );
  });

  it('switches the task chart from daily to weekly buckets for this month', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    fixture.detectChanges();

    httpTestingController.expectOne('/api/dashboard?period=week').flush(dashboard);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.chart-column')).toHaveLength(1);
    expect(fixture.nativeElement.querySelector('.day-label')?.textContent).toBe('Mon');

    const periodSelect = fixture.nativeElement.querySelector(
      '[aria-label="Chart period"]',
    ) as HTMLSelectElement;
    periodSelect.value = 'month';
    periodSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    httpTestingController.expectOne('/api/dashboard?period=month').flush(dashboard);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.chart-column')).toHaveLength(5);
    expect(fixture.nativeElement.querySelector('.day-label')?.textContent).toBe('Week 1');
    expect(fixture.nativeElement.querySelector('.chart-summary')?.textContent).toContain(
      'tasks completed this month',
    );
    expect(fixture.nativeElement.querySelector('.bar-chart')?.getAttribute('aria-label')).toBe(
      'Completed and pending tasks by week',
    );
  });

  it('navigates to the Team page from the workload widget', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/dashboard');
    fixture.detectChanges();

    httpTestingController.expectOne('/api/dashboard?period=week').flush(dashboard);
    fixture.detectChanges();

    const viewTeamLink = fixture.nativeElement.querySelector(
      '.workload-panel .panel-link',
    ) as HTMLAnchorElement;
    expect(viewTeamLink.textContent).toContain('View team');
    viewTeamLink.click();
    await fixture.whenStable();
    fixture.detectChanges();

    httpTestingController.expectOne('/api/team').flush([]);
    fixture.detectChanges();

    expect(router.url).toBe('/team');
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toBe('Team');
  });

  it('navigates to My tasks and filters tasks by status', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/tasks');
    fixture.detectChanges();

    const request = httpTestingController.expectOne(
      (candidate) => candidate.url === '/api/tasks' && candidate.params.get('assignee') === 'me',
    );
    const task: TaskItem = {
      id: 'ORB-119',
      title: 'Prepare sprint planning notes',
      project: 'Mobile app v2.0',
      description: 'Collect open questions and estimate remaining work.',
      status: 'To do',
      priority: 'Medium',
      dueDate: 'Dec 06, 2026',
      assignee: 'Jordan Davis',
      initials: 'JD',
      color: 'blue',
    };
    request.flush([task]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('My tasks');
    expect(fixture.nativeElement.textContent).toContain('Prepare sprint planning notes');

    const statusSelect = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    statusSelect.value = 'To do';
    statusSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const filteredRequest = httpTestingController.expectOne(
      (candidate) => candidate.url === '/api/tasks' && candidate.params.get('status') === 'To do',
    );
    filteredRequest.flush([task]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.task-card')).toHaveLength(1);
  });

  it('loads projects from the projects endpoint', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/projects');
    fixture.detectChanges();

    httpTestingController.expectOne('/api/projects').flush([]);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1')?.textContent).toBe('Projects');
    expect(fixture.nativeElement.textContent).toContain('No projects to show yet.');
  });

  it('loads team members from the team endpoint', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/team');
    fixture.detectChanges();

    httpTestingController.expectOne('/api/team').flush([
      {
        name: 'Olivia Rhye',
        role: 'Designer',
        initials: 'OR',
        assignedTasks: 3,
        completedTasks: 2,
        color: 'violet',
      },
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1')?.textContent).toBe('Team');
    expect(fixture.nativeElement.textContent).toContain('Olivia Rhye');
  });
});
