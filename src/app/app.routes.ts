import { Routes } from '@angular/router';

import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { UserTasksComponent } from './users/user-tasks/user-tasks.component';
import { NotFoundComponent } from './not-found/not-found.component';

import { routes as userRoutes } from './users/users.routes';

export const routes: Routes = [
  {
    path: '', //http://localhost:4200
    component: NoTaskComponent,

    // redirectTo: 'users/u1',
    // pathMatch: 'full',
    // pathMatch: 'prefix',
  },

  {
    path: 'users/:userId', //http://localhost:4200/users/<uid>
    component: UserTasksComponent,
    children: userRoutes,
    data: { message: 'Hello' },
  },

  {
    path: '**', //http://localhost:4200
    component: NotFoundComponent,
  },
];
