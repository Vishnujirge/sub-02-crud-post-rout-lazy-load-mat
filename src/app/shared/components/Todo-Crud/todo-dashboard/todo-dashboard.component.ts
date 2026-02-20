import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/model/postI';
import { TodoServiceService } from '../todo-service.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss'],
})
export class TodoDashboardComponent implements OnInit {
  todoArr: Itodo[] = [];

  constructor(private _todoService: TodoServiceService) {}

  ngOnInit(): void {
    this._todoService.fetch().subscribe({
      next: (data) => {
        this.todoArr = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getTodo(todo: Itodo) {
    this.todoArr.push(todo);
  }
}
