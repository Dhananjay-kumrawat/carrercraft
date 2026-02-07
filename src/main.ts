import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideRouter } from '@angular/router';
// import { AppComponent } from './app/app.component';
// import { routes } from './app/app.routes';
// import {login} from './app/login';
// import { LoginComponent } from './app/login/login';
// bootstrapApplication(LoginComponent, {
//   providers: [provideRouter(routes)]
// }).catch(err => console.error(err));