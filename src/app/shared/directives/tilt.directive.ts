import { Directive, ElementRef, HostListener, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appTilt]',
    standalone: true
})
export class TiltDirective {
    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
        @Inject(PLATFORM_ID) private platformId: Object
    ) { }

    @HostListener('mousemove', ['$event'])
    onMouseMove(event: MouseEvent) {
        if (!isPlatformBrowser(this.platformId)) return;

        const rect = this.el.nativeElement.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
        const rotateY = ((x - centerX) / centerX) * 10;

        this.renderer.setStyle(this.el.nativeElement, 'transform', `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.1s ease-out');
    }

    @HostListener('mouseleave')
    onMouseLeave() {
        if (!isPlatformBrowser(this.platformId)) return;
        this.renderer.setStyle(this.el.nativeElement, 'transform', 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)');
        this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.5s ease-out');
    }
}
