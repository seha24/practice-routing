import { Routes } from '@angular/router';
import { TasksComponent } from '../tasks/tasks.component';
import { NewTaskComponent } from '../tasks/new-task/new-task.component';

export const routes: Routes = [
  {
    path: '', //http://localhost:4200/users/<uid>/tasks
    redirectTo: 'tasks',
    pathMatch: 'full',
  },

  {
    path: 'tasks', //http://localhost:4200/users/<uid>/tasks
    component: TasksComponent,
  },

  {
    path: 'tasks/new', //http://localhost:4200/users/<uid>/tasks
    component: NewTaskComponent,
  },
];
