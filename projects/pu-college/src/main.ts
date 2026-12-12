import { bootstrapApplication } from '@angular/platform-browser';
import { App } from '../../../src/app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
