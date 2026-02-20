import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PostsRoutingModule } from './posts-routing.module';
import { PostDashboardComponent } from '../post-dashboard/post-dashboard.component';
import { PostFormComponent } from '../post-form/post-form.component';
import { PostCardComponent } from '../post-card/post-card.component';

// import { PostDashboardComponent } from './components/post-dashboard/post-dashboard.component';
// import { PostFormComponent } from './components/post-form/post-form.component';
// import { PostCardComponent } from './components/post-card/post-card.component';

@NgModule({
  declarations: [PostDashboardComponent, PostFormComponent, PostCardComponent],
  imports: [
    CommonModule,
    FormsModule, 
    PostsRoutingModule,
  ],
})
export class PostsModule {}
