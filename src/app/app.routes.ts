import { Routes } from '@angular/router';

import { TasksComponent } from './tasks/tasks.component';
import { NoTaskComponent } from './tasks/no-task/no-task.component';
import { UserTasksComponent } from './users/user-tasks/user-tasks.component';

export const routes: Routes = [
  {
    path: '', //http://localhost:4200
    component: NoTaskComponent,
  },

  // {
  //   path: 'tasks', //http://localhost:4200/tasks
  //   component: TasksComponent,
  // },

  {
    path: 'users/:userId', //http://localhost:4200/users/<uid>
    component: UserTasksComponent,
  },
];
