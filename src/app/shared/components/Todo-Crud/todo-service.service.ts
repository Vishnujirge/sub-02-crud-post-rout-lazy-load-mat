import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Itodo } from '../../model/postI';

@Injectable({
  providedIn: 'root',
})
export class TodoServiceService {
  private editTodoSub$: Subject<Itodo> = new Subject<Itodo>();
  editTodoSubObs$: Observable<Itodo> = this.editTodoSub$.asObservable();

  constructor() {}
  todos = [
    { todoItem: 'JS', todoId: '123' },
    { todoItem: 'TS', todoId: '124' },
    { todoItem: 'RxJs', todoId: '125' },
    { todoItem: 'Angular', todoId: '126' },
  ];

  fetch(): Observable<Itodo[]> {
    return of(this.todos);
  }

  createTodo(todoObj: Itodo): Observable<Itodo> {
    // this.todos.push(todoObj);                   // API Call BD
    //Input o6utput use nhi kr rhe to hame yehi data push krna hoga
    return of(todoObj);
  }

  removeTodo(id: string): Observable<Itodo> {
    let getIndex = this.todos.findIndex((t) => t.todoId === id);
    let todos = this.todos.splice(getIndex, 1);
    return of(todos[0]);
  }

  setEditTodo(todoData :Itodo){
    this.editTodoSub$.next(todoData)
  }
}
