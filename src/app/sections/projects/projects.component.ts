import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { projects } from '../../data/portfolio-data';
import { InViewDirective } from '../../shared/directives/in-view.directive';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, InViewDirective],
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
    projects = projects;
}
