import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  template: `
    <div class="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div class="text-9xl font-bold text-slate-200 mb-4">404</div>
      <h1 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Page Not Found</h1>
      <p class="text-slate-600 max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <a routerLink="/" class="btn btn-primary">Go Home</a>
    </div>
  `,
  styles: []
})
export class NotFoundComponent {}
