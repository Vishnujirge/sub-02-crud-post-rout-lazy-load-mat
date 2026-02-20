import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/shared/model/postI';
import { PostServiceService } from '../post-service.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss'],
})
export class PostDashboardComponent implements OnInit {
  postArr: Ipost[] = [];

  constructor(private _postService: PostServiceService) {}

  ngOnInit(): void {
    this._postService.fetchPost().subscribe({
      next: (data) => {
        this.postArr = data;
      },
    });
  }

  
}
