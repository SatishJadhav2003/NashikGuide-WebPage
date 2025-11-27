import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { placesData } from '../../../core/data/places.data';

@Component({
  selector: 'app-places-list',
  templateUrl: './places-list.component.html',
  styles: []
})
export class PlacesListComponent implements OnInit {
  places: any[] = [];
  filteredPlaces: any[] = [];
  categories: string[] = ['All', 'Temples', 'Vineyards', 'Waterfalls', 'Forts'];
  selectedCategory: string = 'All';
  searchQuery: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Explore Places - NashikGuide');
    this.metaService.updateTag({ name: 'description', content: 'Browse the best tourist attractions in Nashik. Filter by temples, vineyards, waterfalls, and forts.' });
    
    this.places = placesData;
    this.filteredPlaces = [...this.places];

    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory = this.capitalize(params['category']);
        this.filterPlaces();
      }
    });
  }

  filterPlaces() {
    let tempPlaces = this.places;

    if (this.selectedCategory !== 'All') {
      tempPlaces = tempPlaces.filter(place => place.category.toLowerCase() === this.selectedCategory.toLowerCase());
    }

    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      tempPlaces = tempPlaces.filter(place => 
        place.name.toLowerCase().includes(query) || 
        place.description.toLowerCase().includes(query)
      );
    }

    this.filteredPlaces = tempPlaces;
  }

  onCategoryChange(category: string) {
    this.selectedCategory = category;
    this.filterPlaces();
    
    // Update URL query param
    if (category === 'All') {
      this.router.navigate([], { relativeTo: this.route, queryParams: { category: null }, queryParamsHandling: 'merge' });
    } else {
      this.router.navigate([], { relativeTo: this.route, queryParams: { category: category.toLowerCase() }, queryParamsHandling: 'merge' });
    }
  }

  onSearch() {
    this.filterPlaces();
  }

  private capitalize(s: string): string {
    if (typeof s !== 'string') return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
}
