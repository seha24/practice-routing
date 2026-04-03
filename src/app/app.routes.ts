import { CanMatchFn, RedirectCommand, Router, Routes } from '@angular/router';
import { inject } from '@angular/core';

import { routes as userRoutes } from './users/users.routes';

import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { NotFoundComponent } from './not-found/not-found.component';

import {
  resolveTitle,
  resolveUserName,
  UserTasksComponent,
} from './users/user-tasks/user-tasks.component';

const canMatchFn: CanMatchFn = (route, segments) => {
  const router = inject(Router);
  const shouldGetAccess = Math.random();

  if (shouldGetAccess < 0.5) {
    return true;
  }

  return new RedirectCommand(router.parseUrl('/unauthorized'));
};

export const routes: Routes = [
  {
    path: '', //http://localhost:4200
    component: NoTaskComponent,

    // redirectTo: 'users/u1',
    // pathMatch: 'full',
    // pathMatch: 'prefix',

    title: 'no task selected',
  },

  {
    path: 'users/:userId', //http://localhost:4200/users/<uid>
    component: UserTasksComponent,
    children: userRoutes,

    canMatch: [canMatchFn],

    data: { message: 'Hello' },

    resolve: {
      userName: resolveUserName,
    },

    title: resolveTitle,
  },

  {
    path: '**', //http://localhost:4200
    component: NotFoundComponent,
  },
];
