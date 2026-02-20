import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/shared/model/postI';
import { UuidService } from '../uuid.service';
import { TodoServiceService } from '../todo-service.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit {
  @ViewChild('todoForm') todoForm!: NgForm;
  @Output() emitNewTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  isInEditMode: boolean = false;

  constructor(
    private _uuid: UuidService,
    private _todoServide: TodoServiceService,
    private _snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.patchTodo();
  }

  patchTodo() {
    this._todoServide.editTodoSubObs$.subscribe((res) => {
      if (res) {
        this.todoForm.form.patchValue(res);
        this.isInEditMode = true;
      }
    });
  }

  onAddTodo(form: NgForm) {
    console.log(form); // full NgForm
    console.log(form.value); // { todoItem: 'abc' }
    console.log(form.valid); // true / false
  }

  onTodoSubmit() {
    if (this.todoForm.valid) {
      let TODO_OBJ: Itodo = {
        ...this.todoForm.value,
        todoId: this._uuid.uuid,
      };
      console.log(TODO_OBJ);
      this._todoServide.createTodo(TODO_OBJ).subscribe({
        next: (data) => {
          this.todoForm.reset();

          console.log(data);
          this.emitNewTodo.emit(data); //form se data dashboard me send krna hai
        },
        error: (err) => {
          console.log(err);
        },
      });

      // this._snackBar.open('Todo added ✅ successfully ✔', 'Close', {
      //   duration: 1500,
      //   horizontalPosition: 'center',
      //   verticalPosition: 'top',
      //   panelClass: ['success-snackbar'],
      // });

      this._snackBar.openFromComponent(SnackbarComponent, {
        data: {
          message: 'Todo added successfully ✅',
          duration: 1500,
        },
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: ['success-snackbar'],
      });

      // this._snackBar.open('Todo added ✅ successfully ✔', 'Close', {
      //   duration: 1500,
      //   horizontalPosition: 'center',
      //   verticalPosition: 'top',
      //   panelClass: ['success-snackbar'],
      // });
    }
  }
}
