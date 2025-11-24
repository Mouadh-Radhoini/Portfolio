import { Directive, ElementRef, OnInit, OnDestroy, Inject, PLATFORM_ID, Renderer2, Input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
    selector: '[appInView]',
    standalone: true
})
export class InViewDirective implements OnInit, OnDestroy {
    @Input() animationType: 'fade-up' | 'fade-in' | 'scale-in' | 'slide-in-right' = 'fade-up';
    @Input() staggerDelay: number = 0; // ms delay for stagger effect
    @Input() threshold: number = 0.1; // How much of element must be visible

    private observer: IntersectionObserver | undefined;

    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
        @Inject(PLATFORM_ID) private platformId: Object
    ) { }

    ngOnInit() {
        if (isPlatformBrowser(this.platformId)) {
            // Add animation class immediately
            this.renderer.addClass(this.el.nativeElement, this.animationType);

            // Set up observer
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Apply stagger delay if specified
                        if (this.staggerDelay > 0) {
                            setTimeout(() => {
                                this.renderer.addClass(this.el.nativeElement, 'in-view');
                            }, this.staggerDelay);
                        } else {
                            this.renderer.addClass(this.el.nativeElement, 'in-view');
                        }

                        // Unobserve after animation triggers (one-time animation)
                        this.observer?.unobserve(entry.target);
                    }
                });
            }, {
                threshold: this.threshold,
                rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
            });

            this.observer.observe(this.el.nativeElement);
        }
    }

    ngOnDestroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}
