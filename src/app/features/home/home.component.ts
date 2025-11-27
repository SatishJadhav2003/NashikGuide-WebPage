import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { placesData } from '../../core/data/places.data';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styles: []
})
export class HomeComponent implements OnInit {
  featuredPlaces: any[] = [];

  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle('NashikGuide - Explore the Wine Capital of India');
    this.metaService.updateTag({ name: 'description', content: 'Discover the best places to visit in Nashik, from ancient temples to scenic vineyards. Plan your trip to the Wine Capital of India.' });
    
    // Load top 3 places as featured
    this.featuredPlaces = placesData.slice(0, 3);
  }
}
