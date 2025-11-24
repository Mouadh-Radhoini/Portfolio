import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { certifications } from '../../data/portfolio-data';

@Component({
    selector: 'app-certifications',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './certifications.component.html',
    styleUrls: ['./certifications.component.scss']
})
export class CertificationsComponent {
    certifications = certifications;
}
