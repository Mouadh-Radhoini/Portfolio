import { Injectable, signal, computed, effect, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    isDarkTheme = signal<boolean>(true); // Default to dark
    currentTheme = computed(() => this.isDarkTheme() ? 'dark' : 'light');

    constructor(@Inject(PLATFORM_ID) private platformId: Object) {
        if (isPlatformBrowser(this.platformId)) {
            this.initTheme();
        }

        effect(() => {
            if (isPlatformBrowser(this.platformId)) {
                const isDark = this.isDarkTheme();
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
                if (isDark) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        });
    }

    private initTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            this.isDarkTheme.set(savedTheme === 'dark');
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.isDarkTheme.set(prefersDark);
        }
    }

    toggleTheme() {
        this.isDarkTheme.update(dark => !dark);
    }
}
