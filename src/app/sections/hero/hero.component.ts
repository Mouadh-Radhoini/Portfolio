import { Component, OnInit, OnDestroy, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroSceneComponent } from '../../shared/three/hero-scene/hero-scene.component';
import { Button3DComponent } from '../../shared/components/button-3d/button-3d.component';
import { SocialLinksComponent } from '../../shared/components/social-links/social-links.component';
import { ScrollService } from '../../core/services/scroll.service';
import { heroData } from '../../data/portfolio-data';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, HeroSceneComponent, Button3DComponent, SocialLinksComponent],
    templateUrl: './hero.component.html',
    styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
    @ViewChild(HeroSceneComponent) heroScene!: HeroSceneComponent;

    // Data from portfolio-data.ts
    badge = heroData.badge;
    mainTitle = heroData.mainTitle;
    titles = heroData.typingTitles;
    subtitle = heroData.subtitle;
    primaryCTA = heroData.primaryCTA;
    secondaryCTA = heroData.secondaryCTA;

    currentTitleIndex = 0;
    displayText = signal('');
    showCursor = true;
    private isDeleting = false;
    private charIndex = 0;
    private timeoutId: any;

    private readonly typingSpeedMin = 35;
    private readonly typingSpeedMax = 90;
    private readonly deletingSpeedMin = 25;
    private readonly deletingSpeedMax = 50;
    private readonly pauseBetweenWords = 250;
    private readonly pauseAtEnd = 1200;
    private readonly pauseBetweenTitles = 400;

    constructor(private scrollService: ScrollService) { }

    ngOnInit() {
        this.startTypingLoop();
    }

    ngOnDestroy() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
    }

    private startTypingLoop() {
        this.typeStep();
    }

    private typeStep() {
        const currentTitle = this.titles[this.currentTitleIndex];

        if (!this.isDeleting) {
            if (this.charIndex < currentTitle.length) {
                this.charIndex++;
                this.displayText.set(currentTitle.substring(0, this.charIndex));
                const delay = this.getTypingDelay(currentTitle[this.charIndex - 1]);
                this.timeoutId = setTimeout(() => this.typeStep(), delay);
            } else {
                this.timeoutId = setTimeout(() => {
                    this.isDeleting = true;
                    this.typeStep();
                }, this.pauseAtEnd);
            }
        } else {
            if (this.charIndex > 0) {
                this.charIndex--;
                this.displayText.set(currentTitle.substring(0, this.charIndex));
                const delay = this.getDeletingDelay();
                this.timeoutId = setTimeout(() => this.typeStep(), delay);
            } else {
                this.isDeleting = false;
                this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titles.length;
                this.timeoutId = setTimeout(() => this.typeStep(), this.pauseBetweenTitles);
            }
        }
    }

    private getTypingDelay(char: string): number {
        const baseDelay = this.randomDelay(this.typingSpeedMin, this.typingSpeedMax);
        if (char === ' ' || char === '.' || char === '!' || char === ',' || char === '?') {
            return baseDelay + this.pauseBetweenWords;
        }
        return baseDelay;
    }

    private getDeletingDelay(): number {
        return this.randomDelay(this.deletingSpeedMin, this.deletingSpeedMax);
    }

    private randomDelay(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    scrollTo(fragment: string) {
        if (this.heroScene && fragment === this.primaryCTA.action) {
            this.heroScene.animateCameraToProjects();
        }

        setTimeout(() => {
            this.scrollService.scrollToFragment(fragment);
        }, fragment === this.primaryCTA.action ? 1400 : 0);
    }
}
