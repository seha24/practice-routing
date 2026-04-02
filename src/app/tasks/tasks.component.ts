import {
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { TasksService } from './tasks.service';
import { TaskComponent } from './task/task.component';

/*
@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent {
  userId = input.required<string>();
  order = input<'asc' | 'desc'>('asc');

  private tasksService = inject(TasksService);

  // userTasks = computed(() =>
  //   this.tasksService
  //     .allTasks()
  //     .filter((task) => task.userId === this.userId()),
  // );

  userTasks = computed(() => {
    return this.tasksService
      .allTasks()
      .filter((task) => task.userId === this.userId());
  });
}
*/

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  userId = input.required<string>();

  private tasksService = inject(TasksService);
  private destroyRef = inject(DestroyRef);

  order: 'asc' | 'desc' = 'asc';

  userTasks = computed(() => {
    return this.tasksService
      .allTasks()
      .filter((task) => task.userId === this.userId());
  });

  ngOnInit() {
    const subscription = this.activatedRoute.queryParams.subscribe({
      next: (params) => {
        this.order = params['order'];
      },
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
