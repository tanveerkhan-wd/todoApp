import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RectangleBtnComponent } from './rectangle-btn/rectangle-btn.component';



@NgModule({
  declarations: [RectangleBtnComponent],
  imports: [
    CommonModule
  ],
  exports: [RectangleBtnComponent]
})
export class SharedModule { }
