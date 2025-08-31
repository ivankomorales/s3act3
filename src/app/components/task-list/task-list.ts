import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common'; // si usas @if/@for no hace falta NgIf/NgFor
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TaskService, Task } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css'],
})
export class TaskListComponent implements OnInit {
  completedUppercaseTasks$!: Observable<Task[]>;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {

    this.completedUppercaseTasks$ = this.taskService.getTasks().pipe(
      map(tasks =>
        tasks
          .filter(t => t.completed)
          .map(t => ({ ...t, name: t.name.toUpperCase() }))
      )
    );
  }
}
