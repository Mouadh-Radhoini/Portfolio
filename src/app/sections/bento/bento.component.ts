import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { bentoCards } from '../../data/portfolio-data';
import { InViewDirective } from '../../shared/directives/in-view.directive';

@Component({
    selector: 'app-bento',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './bento.component.html',
    styleUrls: ['./bento.component.scss']
})
export class BentoComponent {
    cards = bentoCards;
}
