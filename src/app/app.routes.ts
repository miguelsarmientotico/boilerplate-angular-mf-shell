import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'remote',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: "http://localhost:4201/remoteEntry.js",
        exposedModule: './Component',
      })
        .then(m => {
          console.log(m);
          return m.AppComponent;
        })
  },
];
