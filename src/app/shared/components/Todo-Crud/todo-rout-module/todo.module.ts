import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TodoRoutingModule } from './todo-routing.module';
import { TodoDashboardComponent } from '../todo-dashboard/todo-dashboard.component';
import { TodoListComponent } from '../todo-list/todo-list.component';
import { TodoFormComponent } from '../todo-form/todo-form.component';
import { Routes } from '@angular/router';
const routes: Routes = [
  {
    path: '',
    component: TodoDashboardComponent
  }
];

@NgModule({
  declarations: [TodoDashboardComponent, TodoListComponent, TodoFormComponent],
  imports: [
    CommonModule,
    FormsModule, 
    TodoRoutingModule,
  ],
})
export class TodoModule {}
