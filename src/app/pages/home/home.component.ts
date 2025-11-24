import { Component } from '@angular/core';
import { HeroComponent } from '../../sections/hero/hero.component';
import { BentoComponent } from '../../sections/bento/bento.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { TestimonialsComponent } from '../../sections/testimonials/testimonials.component';
import { CertificationsComponent } from '../../sections/certifications/certifications.component';
import { ContactComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    BentoComponent,
    ProjectsComponent,
    TestimonialsComponent,
    CertificationsComponent,
    ContactComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-bento></app-bento>
    <app-projects></app-projects>
    <app-testimonials></app-testimonials>
    <app-certifications></app-certifications>
    <app-contact></app-contact>
  `
})
export class HomeComponent { }

