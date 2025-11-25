import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';
import { personalInfo } from '../../data/portfolio-data';
import emailjs from '@emailjs/browser';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, SocialLinksComponent],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
    email = personalInfo.email;
    phone = personalInfo.phone;
    location = personalInfo.location;

    isSubmitting = false;
    submitSuccess = false;
    submitError = false;

    contactForm!: FormGroup;

    constructor(private fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            message: ['', [Validators.required, Validators.minLength(10)]],
        });
    }

    get f() {
        return this.contactForm.controls;
    }

    submit() {
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            return;
        }

        console.log('Form Data:', this.contactForm.value);

        this.isSubmitting = true;
        this.submitSuccess = false;
        this.submitError = false;

        emailjs.send(
            'service_8kzwxlq',
            'template_45umzeq',
            {
                from_name: this.contactForm.value.name,
                from_email: this.contactForm.value.email,
                message: this.contactForm.value.message,
                to_name: 'Mouadh',
            },
            's647sp7iKfvAu5mTL'
        )
            .then(() => {
                console.log('Message sent successfully!');
                this.submitSuccess = true;
                this.isSubmitting = false;

                setTimeout(() => {
                    this.contactForm.reset();
                    this.submitSuccess = false;
                }, 3000);
            })
            .catch((err) => {
                console.error('Send failed:', err);
                this.submitError = true;
                this.isSubmitting = false;

                setTimeout(() => {
                    this.submitError = false;
                }, 5000);
            });
    }
}
