import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class ScrollService {

    constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

    scrollToFragment(fragmentId: string) {
        if (isPlatformBrowser(this.platformId)) {
            const element = document.getElementById(fragmentId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    }
}
