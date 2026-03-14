import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, RouterModule, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import {BrowserAnimationsModule, provideAnimations} from '@angular/platform-browser/animations'
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { headerInterceptor } from './core/interceptors/header/header.interceptor';
import { loaderInterceptor } from './core/interceptors/global-loading/loader.interceptor';
import { handleErrorInterceptor } from './core/interceptors/handle-error/handle-error.interceptor';
import { NgxSpinnerModule } from "ngx-spinner";

export const appConfig: ApplicationConfig = {
  providers: [
    BrowserAnimationsModule,
    NgxSpinnerModule,
    provideAnimations(), 
    provideToastr(),
    provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(),withInterceptors([headerInterceptor,loaderInterceptor,handleErrorInterceptor])),provideRouter(routes,withViewTransitions()),
    importProvidersFrom( RouterModule , BrowserAnimationsModule)
  ]
  // withInMemoryScrolling({scrollPositionRestoration:top}))
};
