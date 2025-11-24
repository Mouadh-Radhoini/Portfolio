import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-section-title',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="mb-12 text-center md:text-left">
      <span *ngIf="eyebrow" class="block text-brand-500 font-semibold tracking-wider uppercase text-sm mb-2">
        {{ eyebrow }}
      </span>
      <h2 class="text-3xl md:text-5xl font-bold text-surface-900 dark:text-white">
        {{ title }}
      </h2>
    </div>
  `
})
export class SectionTitleComponent {
    @Input() title: string = '';
    @Input() eyebrow: string = '';
}
