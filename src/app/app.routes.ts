import { Routes } from '@angular/router';

import { TasksComponent } from './tasks/tasks.component';
import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { UserTasksComponent } from './users/user-tasks/user-tasks.component';
import { NewTaskComponent } from './tasks/new-task/new-task.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  {
    path: '', //http://localhost:4200
    component: NoTaskComponent,
  },

  {
    path: 'users/:userId', //http://localhost:4200/users/<uid>
    component: UserTasksComponent,
    children: [
      {
        path: 'tasks', //http://localhost:4200/users/<uid>/tasks
        component: TasksComponent,
      },

      {
        path: 'tasks/new', //http://localhost:4200/users/<uid>/tasks
        component: NewTaskComponent,
      },
    ],
  },

  {
    path: '**', //http://localhost:4200
    component: NotFoundComponent,
  },
];
