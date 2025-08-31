import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  getTasks(): Observable<Task[]> {
    const tasks: Task[] = [
      { id: 1, name: 'Estudiar Angular', completed: true },
      { id: 2, name: 'Comprar víveres', completed: false },
      { id: 3, name: 'Hacer ejercicio', completed: false },
      { id: 4, name: 'Llamar a un amigo', completed: true },
    ];
    // simulamos asincronía
    return of(tasks).pipe(delay(800));
  }
}
