// import { Routes } from '@angular/router';
// import { Login } from './login';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', component: Login }
// ];
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { Component } from '@angular/compiler';
import { HomeComponent } from './home/home';

export const routes: Routes = [
 { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {path: 'registration', component:RegisterComponent},
  {path:'home',component: HomeComponent}
];
