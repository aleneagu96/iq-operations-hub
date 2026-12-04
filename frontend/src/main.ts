import { bootstrapApplication } from '@angular/platform-browser';
import { isDevMode } from '@angular/core';
import { appConfig } from './app/app.config';
import { App } from './app/app';

async function prepareApp(): Promise<void> {
  if (isDevMode()) {
    const { worker } = await import('./app/mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }

  await bootstrapApplication(App, appConfig);
}

prepareApp().catch((error: unknown) => console.error(error));
