import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from 'src/app/shared/model/postI';
import { PostServiceService } from '../post-service.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss'],
})
export class PostFormComponent implements OnInit {
  @ViewChild('postForm') postForm!: NgForm;

  isIsEditMode: boolean = false;

  constructor(
    private _postService: PostServiceService,
    private __snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {}

  onPostSubmit() {
    if (this.postForm.valid) {
      const POST_OBJ: Ipost = {
        ...this.postForm.value,
        id: crypto.randomUUID(), // ✅ unique id (same as todo)
      };

      console.log(POST_OBJ);

      this._postService.createPost(POST_OBJ).subscribe({
        next: (data) => {
          console.log(data);

          // this.emitNewPost.emit(data); // send to parent
        },
      });
      this.__snackBar.openFromComponent(SnackbarComponent, {
        data: {
          message: 'Post added successfully ✅',
          duration: 1700,
        },
        horizontalPosition: 'center',
        verticalPosition: 'top',
        panelClass: ['success-snackbar'],
      });

      this.postForm.reset();
    }
  }
}
