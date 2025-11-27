import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PlacesListComponent } from './places-list/places-list.component';
import { PlaceDetailComponent } from './place-detail/place-detail.component';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  { path: '', component: PlacesListComponent },
  { path: ':slug', component: PlaceDetailComponent }
];

@NgModule({
  declarations: [
    PlacesListComponent,
    PlaceDetailComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class PlacesModule { }
