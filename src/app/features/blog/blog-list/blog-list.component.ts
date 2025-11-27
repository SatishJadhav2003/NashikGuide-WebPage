import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styles: []
})
export class BlogListComponent implements OnInit {
  posts = [
    {
      id: 1,
      title: 'Top 5 Vineyards to Visit in Nashik',
      excerpt: 'Nashik is known as the Wine Capital of India. Here are the top 5 vineyards you must visit for an exquisite wine tasting experience.',
      date: 'October 15, 2023',
      author: 'Priya Sharma',
      image: 'assets/images/blog-vineyard.jpg',
      category: 'Travel Guide'
    },
    {
      id: 2,
      title: 'A Spiritual Journey: Trimbakeshwar Temple',
      excerpt: 'Discover the history and significance of Trimbakeshwar, one of the twelve Jyotirlingas, located near Nashik.',
      date: 'September 28, 2023',
      author: 'Rahul Deshmukh',
      image: 'assets/images/blog-temple.jpg',
      category: 'Culture'
    },
    {
      id: 3,
      title: 'Monsoon Trekking in Sahyadris',
      excerpt: 'The best trekking spots near Nashik to explore during the monsoon season. From Harihar Fort to Pandavleni Caves.',
      date: 'August 10, 2023',
      author: 'Amit Patel',
      image: 'assets/images/blog-trek.jpg',
      category: 'Adventure'
    }
  ];

  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    this.titleService.setTitle('Blog - NashikGuide');
    this.metaService.updateTag({ name: 'description', content: 'Read the latest updates, travel guides, and stories about Nashik.' });
  }
}
