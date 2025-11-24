import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-button-3d',
    standalone: true,
    imports: [CommonModule],
    template: `
    <button class="relative inline-flex group">
      <div class="absolute transition-all duration-200 rounded-lg -inset-px bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:shadow-lg group-hover:shadow-cyan-500/50"></div>
      <div class="relative inline-flex items-center justify-center px-6 py-3 text-base font-bold text-white transition-all duration-200 bg-slate-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transform group-hover:-translate-y-1 group-active:translate-y-0">
        <ng-content></ng-content>
      </div>
    </button>
  `
})
export class Button3DComponent { }
