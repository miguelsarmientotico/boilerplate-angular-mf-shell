import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'remote',
    loadComponent: () =>
      loadRemoteModule({
        type: 'manifest',
        remoteName: "mfe1",
        exposedModule: './Component',
      })
        .then(m => {
          console.log(m);
          return m.AppComponent;
        })
  },
];
