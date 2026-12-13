import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { TitleStrategy, provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';
import { SCHOOL_SITE } from './school-site';
import { SeoTitleStrategy } from './shared/seo';
import { SITE } from './shared/site';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withRouterConfig({ onSameUrlNavigation: 'reload' })),
    { provide: SITE, useValue: SCHOOL_SITE },
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
