import { Component, Inject, OnInit } from '@angular/core';
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarRef,
} from '@angular/material/snack-bar';

@Component({
  selector: 'app-snackbar',
  templateUrl: './snackbar.component.html',
})
export class SnackbarComponent implements OnInit {
  progress = 100;
  intervalId!: any;

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private snackRef: MatSnackBarRef<SnackbarComponent>,
  ) {}

  ngOnInit(): void {
    const totalTime = this.data.duration || 1500;
    const stepTime = 100;
    const stepValue = 100 / (totalTime / stepTime);

    this.intervalId = setInterval(() => {
      this.progress -= stepValue;

      if (this.progress <= 0) {
        this.snackRef.dismiss();
        clearInterval(this.intervalId);
      }
    }, stepTime);
  }
}
