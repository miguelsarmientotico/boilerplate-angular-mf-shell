import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'remote',
    loadComponent: () => import('boilerplate-module-federation-mfe1/Component')
      .then(m => {
        console.log(m);
        return m.AppComponent;
      })
  },
];
