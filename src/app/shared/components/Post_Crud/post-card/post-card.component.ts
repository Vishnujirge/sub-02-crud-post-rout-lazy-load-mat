import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost, Itodo } from 'src/app/shared/model/postI';
import { PostServiceService } from '../post-service.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
})
export class PostCardComponent implements OnInit {
  @Input() postArr!: Ipost[];
  constructor(
    private _matDialog: MatDialog,
    private _postServeice: PostServiceService,
  ) {}

  onRemove(id: string) {
    console.log(id);
    // let getIndex = this.postArr.findIndex((p) => p.id === id);
    // this.postArr.splice(getIndex, 1);

    let matConfigPost = new MatDialogConfig();
    matConfigPost.data = `Are you sure , you want to remove this data ${id}`;

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfigPost);
    matDialogRef.afterClosed().subscribe((flag) => {
      if (flag) {
        this._postServeice.removePost(id).subscribe({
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

onEdit(postObj : Ipost){
  console.log(postObj);
  

}

  ngOnInit(): void {}
}
