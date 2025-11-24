import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { testimonials } from '../../data/portfolio-data';
import { InViewDirective } from '../../shared/directives/in-view.directive';

@Component({
    selector: 'app-testimonials',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './testimonials.component.html',
    styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
    testimonials = testimonials;
}
