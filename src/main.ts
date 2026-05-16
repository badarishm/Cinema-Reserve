import { bootstrapApplication } from '@angular/platform-browser';

import {
    provideRouter
} from '@angular/router';

import {
    HTTP_INTERCEPTORS,
    provideHttpClient
} from '@angular/common/http';

import {
    importProvidersFrom
} from '@angular/core';

import {
    FormsModule
} from '@angular/forms';

import { AppComponent } from './app/app';

import { routes } from './app/app.routes';
import { AuthInterceptor } from './app/services/auth.interceptor';

bootstrapApplication(AppComponent, {

  providers: [

    provideRouter(routes),

    provideHttpClient(),

    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },

    importProvidersFrom(
      FormsModule
    )

  ]

}).catch(err => console.error(err));