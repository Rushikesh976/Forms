import { Routes } from '@angular/router';
import { TemplateForm } from './Components/template-form/template-form';
import { ReactiveForm } from './Components/reactive-form/reactive-form';
import { Home } from './home/home';

export const routes: Routes = [
   {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'template-form',
    component: TemplateForm
  },
  {
    path: 'reactive-form',
    component: ReactiveForm
  }
];
