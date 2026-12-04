# IqOperationsHub

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Technologies

| Technology | What it does in this project |
| --- | --- |
| **Angular 22** | Provides the frontend framework: standalone components, templates, dependency injection, and routing for the dashboard and workspace pages. |
| **TypeScript** | The application language. It adds types to component logic, API responses, and shared workspace models. |
| **NGXS** | Manages dashboard widget layout state. The dashboard reads widget order from the store and dispatches an action when widgets are reordered. |
| **RxJS** | Provides the `Observable`-based flow used by `HttpClient` for workspace API requests. |
| **Nx** | Manages the repository workspace and provides cached build, serve, and test targets for the frontend project. |
| **MSW** | Mocks the REST API in development, returning sample dashboard, project, task, and team data without requiring a backend. |
| **Jest** | Runs unit and integration-style component tests with Angular TestBed and the HTTP testing utilities. |
| **Angular CDK** | Supplies drag-and-drop behavior so users can reorder dashboard widgets. |
| **SCSS** | Styles the application, including shared visual primitives and component-specific layouts. |

## Install dependencies

The Nx workspace and Angular app use separate package manifests. From the
repository root, install both:

```bash
npm ci
npm ci --prefix frontend
```

## Development server

Start the app through Nx from the repository root:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.
You can also run `npm start` from `frontend` to use the Angular CLI directly.

<<<<<<< Updated upstream
=======
The dashboard gets its data from `GET /api/dashboard?period=week|month`. In
development, [MSW](https://mswjs.io/) intercepts this request and returns local
sample data from `src/app/mocks/handlers.ts`; its browser worker is served from
`public/mockServiceWorker.js`. MSW is started before Angular bootstraps and is
disabled in production builds. Replace the mock handler with the real API when
the backend is available.

The dashboard follows a feature-based standalone-component structure:

- `src/app/app.ts` is the lightweight application root.
- `src/app/dashboard/dashboard-page.component.ts` loads dashboard data and
  coordinates page-level interactions.
- `src/app/app-shell/` provides the shared sidebar/navigation shell.
- The sidebar routes to the dashboard, projects, my tasks, and team views.
  Reports and account/settings controls are omitted until those destinations
  have real functionality.
- `src/app/dashboard/widgets/` contains one folder per dashboard widget:
  `metrics/`, `task-chart/`, `team-workload/`, and `activity/`. Each folder keeps
  its standalone component, template, and styles together. Widgets receive data
  from the page through inputs; the task chart emits period changes.
- `src/app/shared/` contains reusable project progress UI and contracts used by
  multiple workspace views.
- Each widget keeps its template, TypeScript, and component-scoped SCSS beside
  one another. Dashboard content styles live with the page; responsive shell
  navigation styles live in `src/app/dashboard/dashboard-shell.scss`. Shared
  primitives are in `src/app/_dashboard-shared.scss`.
- `src/app/shared/models.ts` defines the shared workspace data contracts.
- `src/app/operations-api.service.ts` owns requests for the workspace endpoints.
- The projects, tasks, and team views use `GET /api/projects`,
  `GET /api/tasks?assignee=me`, and `GET /api/team`, with the same development
  MSW setup as the dashboard.
- Dashboard widget order is managed by `DashboardLayoutState` in NGXS. Use each
  widget's drag handle to reorder widgets within its column; Angular CDK handles
  the drag-and-drop interaction.
- The repository root is an Nx workspace. Its `frontend` project exposes build,
  serve, and Jest test targets, with caching for repeatable tasks.

>>>>>>> Stashed changes
## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

From the repository root, build through Nx:

```bash
npm run build
```

Or run the Angular CLI directly from `frontend`:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

From the repository root, execute Jest through Nx:

```bash
npm test
```

Or run [Jest](https://jestjs.io/) with Angular TestBed directly from `frontend`:

```bash
npm test
```

To re-run tests as files change, use:

```bash
npm run test:watch
```

## Continuous integration

The GitHub Actions frontend workflow runs on pushes and pull requests. It uses
Node.js 22.22.3, installs both the Nx and frontend dependencies, and runs the
Jest tests and Angular build through Nx. Commit both lockfiles along with
dependency changes so CI uses the same dependency versions.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
