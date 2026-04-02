import { Routes } from '@angular/router';

import { routes as userRoutes } from './users/users.routes';

import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { NotFoundComponent } from './not-found/not-found.component';

import {
  resolveUserName,
  UserTasksComponent,
} from './users/user-tasks/user-tasks.component';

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
    resolve: {
      userName: resolveUserName,
    },
  },

  {
    path: '**', //http://localhost:4200
    component: NotFoundComponent,
  },
];
