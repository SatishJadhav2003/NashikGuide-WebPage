import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { placesData } from '../../../core/data/places.data';

@Component({
  selector: 'app-place-detail',
  templateUrl: './place-detail.component.html',
  styles: []
})
export class PlaceDetailComponent implements OnInit {
  place: any;
  relatedPlaces: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.loadPlace(slug);
    });
  }

  loadPlace(slug: string) {
    this.place = placesData.find((p: any) => p.slug === slug);

    if (!this.place) {
      this.router.navigate(['/404']);
      return;
    }

    // Update SEO
    this.titleService.setTitle(`${this.place.name} - NashikGuide`);
    this.metaService.updateTag({ name: 'description', content: this.place.description });
    
    // Load related places (same category, excluding current)
    this.relatedPlaces = placesData
      .filter((p: any) => p.category === this.place.category && p.slug !== this.place.slug)
      .slice(0, 3);
      
    // Scroll to top
    window.scrollTo(0, 0);
  }
}
