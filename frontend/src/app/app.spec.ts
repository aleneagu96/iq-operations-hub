import { TestBed } from '@angular/core/testing';
import { provideStore, Store } from '@ngxs/store';
import { firstValueFrom } from 'rxjs';
import { App } from './app';
<<<<<<< Updated upstream
=======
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
>>>>>>> Stashed changes

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
<<<<<<< Updated upstream
    })
      .compileComponents();
  });

  it('should create the app', () => {
=======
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

  it('updates the dashboard widget order through NGXS', async () => {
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

  it('should create the app and request dashboard data', async () => {
>>>>>>> Stashed changes
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toBe('Hello IQ Operations Hub');
  });
});
