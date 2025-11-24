import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pill',
    standalone: true,
    imports: [CommonModule],
    template: `
    <span class="inline-block px-3 py-1 text-xs font-medium rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
      {{ text }}
    </span>
  `
})
export class PillComponent {
    @Input() text: string = '';
}
