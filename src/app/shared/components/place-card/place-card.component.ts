import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-place-card',
  templateUrl: './place-card.component.html',
  styles: []
})
export class PlaceCardComponent {
  @Input() place: any;
}
