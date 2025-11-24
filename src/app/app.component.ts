import { Component, HostBinding } from '@angular/core';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { HeroComponent } from './sections/hero/hero.component';
import { BentoComponent } from './sections/bento/bento.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { TestimonialsComponent } from './sections/testimonials/testimonials.component';
import { CertificationsComponent } from './sections/certifications/certifications.component';
import { ContactComponent } from './sections/contact/contact.component';
import { routeAnimations } from './core/animations/route-animations';
import { ThemeService } from './core/services/theme.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        NavbarComponent,
        FooterComponent,
        HeroComponent,
        BentoComponent,
        ProjectsComponent,
        TestimonialsComponent,
        CertificationsComponent,
        ContactComponent
    ],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    animations: [routeAnimations]
})
export class AppComponent {
    @HostBinding('@routeAnimations') routeAnimations = true;

    constructor(public themeService: ThemeService) { }
}
