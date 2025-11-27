import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styles: []
})
export class AboutComponent implements OnInit {
  team = [
    {
      name: 'Rohan Patil',
      role: 'Founder & Guide',
      image: 'assets/images/team-1.jpg',
      bio: 'A Nashik local with a passion for history and wine.'
    },
    {
      name: 'Sneha Joshi',
      role: 'Content Curator',
      image: 'assets/images/team-2.jpg',
      bio: 'Loves exploring hidden waterfalls and writing about them.'
    }
  ];

  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle('About Us - NashikGuide');
    this.metaService.updateTag({ name: 'description', content: 'Learn about the team behind NashikGuide and our mission to promote tourism in Nashik.' });
  }
}
