import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';
import { InViewDirective } from '../../shared/directives/in-view.directive';
import { personalInfo } from '../../data/portfolio-data';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, FormsModule, SocialLinksComponent, InViewDirective],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
    email = personalInfo.email;
    phone = personalInfo.phone;
    location = personalInfo.location;

    formData = {
        name: '',
        email: '',
        message: ''
    };

    onSubmit() {
        console.log('Form submitted:', this.formData);
        // Add your form submission logic here
        // For now, just log the data
        alert(`Thank you! I'll get back to you at ${this.formData.email}`);

        // Reset form
        this.formData = {
            name: '',
            email: '',
            message: ''
        };
    }
}
