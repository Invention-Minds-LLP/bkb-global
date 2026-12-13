import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { TitleStrategy, provideRouter, withComponentInputBinding, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { SeoTitleStrategy } from '../../../../src/app/shared/seo';
import { SITE } from '../../../../src/app/shared/site';
import { routes } from './app.routes';
import { PU_SITE } from './pu-site';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withRouterConfig({ onSameUrlNavigation: 'reload' })),
    { provide: SITE, useValue: PU_SITE },
    { provide: TitleStrategy, useClass: SeoTitleStrategy },
  ],
};
