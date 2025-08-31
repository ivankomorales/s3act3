# Base 3.3 — Componentes y Observables en Angular

## Objetivo

Implementar un componente que consuma un servicio de tareas usando un observable y operadores RxJS para filtrar y transformar los datos.

## Servicio

```ts
@Injectable({ providedIn: 'root' })
export class TaskService {
  getTasks(): Observable<Task[]> {
    const tasks: Task[] = [
      { id: 1, name: 'Estudiar Angular', completed: true },
      { id: 2, name: 'Comprar víveres', completed: false },
      { id: 3, name: 'Hacer ejercicio', completed: false },
      { id: 4, name: 'Llamar a un amigo', completed: true },
    ];
    return of(tasks).pipe(delay(800));
  }
}
```
