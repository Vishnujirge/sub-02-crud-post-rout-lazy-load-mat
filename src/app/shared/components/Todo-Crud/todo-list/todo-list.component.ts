import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from 'src/app/shared/model/postI';
import { TodoServiceService } from '../todo-service.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  @Input() todoArr: Itodo[] = [];
  constructor(
    private _todoService: TodoServiceService,
    private _matDialog: MatDialog,
  ) {}

  ngOnInit(): void {}
  onEdit(todo: Itodo) {
    console.log(todo);
    this._todoService.setEditTodo(todo)
  }

  trackById(index: number, item: Itodo) {
    return item.todoId;
  }

  onRemove(id: string) {
    console.log(id);
    let matConfig = new MatDialogConfig();
    matConfig.data = `Are You Sure , You Want To Remove This Data With Id ${id}`;

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig);
    matDialogRef.afterClosed().subscribe((flag) => {
      if (flag) {
        //API call of remove
        this._todoService.removeTodo(id).subscribe({
          next: (res) => {
            console.log(res);
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    });
  }
}
