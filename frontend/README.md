# IqOperationsHub

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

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

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with [Jest](https://jestjs.io/) and Angular TestBed, run:

```bash
npm test
```

To re-run tests as files change, use:

```bash
npm run test:watch
```

## Continuous integration

The GitHub Actions frontend workflow runs on pushes and pull requests. It uses
Node.js 22.22.3, installs dependencies with `npm ci`, runs the Jest tests, and
builds the application. Commit `package-lock.json` along with dependency changes
so CI uses the same dependency versions.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
