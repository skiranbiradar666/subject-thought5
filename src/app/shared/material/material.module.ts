import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';


const matArr = [MatButtonModule, MatDialogModule, MatIconModule, MatSnackBarModule, MatProgressSpinnerModule]





@NgModule({
  declarations: [],
  imports: [...matArr,
    CommonModule
  ],
  exports : [...matArr]
})
export class MaterialModule { }
