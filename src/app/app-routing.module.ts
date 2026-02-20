import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'todo',
    loadChildren: () =>
      import('./shared/components/Todo-Crud/todo-rout-module/todo.module').then(
        (m) => m.TodoModule,
      ),
  },
  {
    path: 'post',
    loadChildren: () =>
      import('./shared/components/Post_Crud/posts-rout-module/posts.module').then(
        (m) => m.PostsModule,
      ),
  },
  {
    path: '',
    redirectTo: 'todo',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { TodoDashboardComponent } from './shared/components/Todo-Crud/todo-dashboard/todo-dashboard.component';
// import { PostDashboardComponent } from './shared/components/Post_Crud/post-dashboard/post-dashboard.component';

// const routes: Routes = [
//   { path: 'todo', component: TodoDashboardComponent },
//   { path: 'post', component: PostDashboardComponent },
// ];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule],
// })
// export class AppRoutingModule {}
