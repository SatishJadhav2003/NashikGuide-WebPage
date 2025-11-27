import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-badge',
  template: `
    <span [ngClass]="badgeClasses" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize shadow-sm">
      {{ category }}
    </span>
  `,
  styles: []
})
export class BadgeComponent {
  @Input() category: string = '';

  get badgeClasses(): string {
    switch (this.category.toLowerCase()) {
      case 'temples':
        return 'bg-orange-100 text-orange-800';
      case 'vineyards':
        return 'bg-purple-100 text-purple-800';
      case 'waterfalls':
        return 'bg-blue-100 text-blue-800';
      case 'forts':
        return 'bg-stone-100 text-stone-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  }
}
