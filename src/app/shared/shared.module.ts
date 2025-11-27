import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PlaceCardComponent } from './components/place-card/place-card.component';
import { BadgeComponent } from './components/badge/badge.component';

@NgModule({
  declarations: [
    PlaceCardComponent,
    BadgeComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    PlaceCardComponent,
    BadgeComponent,
    CommonModule,
    RouterModule
  ]
})
export class SharedModule { }
