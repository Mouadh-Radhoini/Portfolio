import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, SocialLinksComponent],
    template: `
    <footer class="border-t border-surface-200 dark:border-surface-800 py-12 mt-20 bg-surface-50 dark:bg-slate-950">
      <div class="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div class="mb-6 md:mb-0">
          <p class="text-surface-500 dark:text-surface-400 text-sm">
            © {{ currentYear }} Angular Portfolio. All rights reserved.
          </p>
        </div>
        <app-social-links></app-social-links>
      </div>
    </footer>
  `
})
export class FooterComponent {
    currentYear = new Date().getFullYear();
}
