import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';
import { ScrollService } from '../../../core/services/scroll.service';
import { navItems } from '../../../data/portfolio-data';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
    navItems = navItems;
    isScrolled = signal(false);
    isMenuOpen = signal(false);

    constructor(
        public themeService: ThemeService,
        private scrollService: ScrollService
    ) { }

    @HostListener('window:scroll')
    onScroll() {
        this.isScrolled.set(window.scrollY > 20);
    }

    scrollTo(fragment: string) {
        this.scrollService.scrollToFragment(fragment);
        this.isMenuOpen.set(false);
    }

    toggleMenu() {
        this.isMenuOpen.update(v => !v);
    }
}
