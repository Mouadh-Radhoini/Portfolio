import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, NgZone, Inject, PLATFORM_ID, HostListener } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';
import gsap from 'gsap';

@Component({
    selector: 'app-hero-scene',
    standalone: true,
    imports: [CommonModule],
    template: '<canvas #canvas class="w-full h-full rounded-3xl"></canvas>',
    styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
  `]
})
export class HeroSceneComponent implements AfterViewInit, OnDestroy {
    @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

    private renderer!: THREE.WebGLRenderer;
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private sphere!: THREE.Mesh;

    private logoTorus!: THREE.Mesh;
    private logoParticles!: THREE.Points;
    private sweepLight!: THREE.PointLight;

    private ambientLight!: THREE.AmbientLight;
    private pointLight1!: THREE.PointLight;
    private pointLight2!: THREE.PointLight;

    private backgroundParticles!: THREE.Points;
    private midgroundParticles!: THREE.Points;
    private foregroundParticles!: THREE.Points;

    private animationId!: number;
    private cameraPath!: THREE.CatmullRomCurve3;
    private mouse = { x: 0, y: 0 };
    private targetMouse = { x: 0, y: 0 };
    private scrollProgress = 0;

    private introPlaying = false;
    private introCompleted = false;
    private allowParallax = false;

    constructor(
        private ngZone: NgZone,
        @Inject(PLATFORM_ID) private platformId: Object
    ) { }

    ngAfterViewInit(): void {
        if (isPlatformBrowser(this.platformId)) {
            this.initThree();
            this.createCameraPath();
            this.checkAndPlayIntro();
            this.animate();
            window.addEventListener('resize', this.onWindowResize.bind(this));
        }
    }

    ngOnDestroy(): void {
        if (isPlatformBrowser(this.platformId)) {
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            window.removeEventListener('resize', this.onWindowResize.bind(this));
            if (this.renderer) {
                this.renderer.dispose();
            }
        }
    }

    @HostListener('document:mousemove', ['$event'])
    onMouseMove(event: MouseEvent): void {
        if (isPlatformBrowser(this.platformId) && this.allowParallax) {
            this.targetMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.targetMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        }
    }

    @HostListener('window:scroll')
    onScroll(): void {
        if (isPlatformBrowser(this.platformId)) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            this.scrollProgress = Math.min(scrollTop / scrollHeight, 1);
        }
    }

    private initThree(): void {
        const canvas = this.canvasRef.nativeElement;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 0, 4);

        this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Cyber Neon Sphere - Electric Blue
        const geometry = new THREE.IcosahedronGeometry(1.2, 1);
        const material = new THREE.MeshStandardMaterial({
            color: 0x3b82f6,
            wireframe: true,
            roughness: 0.2,
            metalness: 0.8,
            emissive: 0x3b82f6,
            emissiveIntensity: 0.2
        });
        this.sphere = new THREE.Mesh(geometry, material);
        this.sphere.scale.set(0, 0, 0);
        this.sphere.visible = false;
        this.scene.add(this.sphere);

        this.createLogoGeometry();

        // Cyber Neon Particles
        this.backgroundParticles = this.createParticleLayer(500, 0.015, 0x0a0f1f, 15, 0);
        this.scene.add(this.backgroundParticles);

        this.midgroundParticles = this.createParticleLayer(400, 0.02, 0x38bdf8, 8, 0);
        this.scene.add(this.midgroundParticles);

        this.foregroundParticles = this.createParticleLayer(300, 0.03, 0xec4899, 5, 0);
        this.scene.add(this.foregroundParticles);

        this.ambientLight = new THREE.AmbientLight(0xffffff, 0);
        this.scene.add(this.ambientLight);

        this.pointLight1 = new THREE.PointLight(0x3b82f6, 0);
        this.pointLight1.position.set(5, 5, 5);
        this.scene.add(this.pointLight1);

        this.pointLight2 = new THREE.PointLight(0xa855f7, 0);
        this.pointLight2.position.set(-5, -5, 5);
        this.scene.add(this.pointLight2);

        this.sweepLight = new THREE.PointLight(0xffffff, 0);
        this.sweepLight.position.set(-3, 0, 2);
        this.scene.add(this.sweepLight);
    }

    private createLogoGeometry(): void {
        const torusGeometry = new THREE.TorusKnotGeometry(1, 0.2, 200, 32, 2, 3);
        const torusMaterial = new THREE.MeshStandardMaterial({
            color: 0x38bdf8,
            metalness: 0.8,
            roughness: 0.2,
            emissive: 0x3b82f6,
            emissiveIntensity: 0.4
        });

        this.logoTorus = new THREE.Mesh(torusGeometry, torusMaterial);
        this.logoTorus.visible = false;
        this.scene.add(this.logoTorus);

        this.createLogoParticles(torusGeometry);
    }

    private createLogoParticles(geometry: THREE.TorusKnotGeometry): void {
        const positions = geometry.attributes['position'];
        const particleCount = positions.count;
        const particleGeometry = new THREE.BufferGeometry();
        const particlePositions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            particlePositions[i * 3] = positions.getX(i);
            particlePositions[i * 3 + 1] = positions.getY(i);
            particlePositions[i * 3 + 2] = positions.getZ(i);
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const particleMaterial = new THREE.PointsMaterial({
            size: 0.03,
            color: 0x38bdf8,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending
        });

        this.logoParticles = new THREE.Points(particleGeometry, particleMaterial);
        this.scene.add(this.logoParticles);
    }

    private createParticleLayer(count: number, size: number, color: number, spread: number, opacity: number): THREE.Points {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * spread;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            size,
            color,
            transparent: true,
            opacity,
            blending: THREE.AdditiveBlending
        });

        return new THREE.Points(geometry, material);
    }

    private createCameraPath(): void {
        const waypoints = [
            new THREE.Vector3(0, 0.5, 3),
            new THREE.Vector3(-0.3, 0.3, 2.5),
            new THREE.Vector3(0.2, 0, 2),
            new THREE.Vector3(0, -0.2, 2.8),
            new THREE.Vector3(0.3, 0.1, 3.5),
            new THREE.Vector3(0, 0, 4)
        ];

        this.cameraPath = new THREE.CatmullRomCurve3(waypoints);
    }

    private checkAndPlayIntro(): void {
        if (isPlatformBrowser(this.platformId)) {
            this.playLogoIntroAnimation();
        }
    }

    private playLogoIntroAnimation(): void {
        this.introPlaying = true;
        this.allowParallax = false;

        this.logoTorus.visible = true;
        this.logoTorus.scale.set(0.8, 0.8, 0.8);

        const tl = gsap.timeline({
            onComplete: () => {
                this.introPlaying = false;
                this.introCompleted = true;
                this.allowParallax = true;

                this.logoTorus.visible = false;
                this.logoParticles.visible = false;
            }
        });

        tl.to(this.ambientLight, { intensity: 0.3, duration: 0.5, ease: 'power2.out' }, 0);
        tl.to(this.logoTorus.rotation, { y: Math.PI * 2, duration: 3, ease: 'none' }, 0);
        tl.to(this.sweepLight, { intensity: 8, duration: 0.3, ease: 'power2.in' }, 0.5);
        tl.to(this.sweepLight.position, { x: 3, duration: 1.2, ease: 'power2.inOut' }, 0.5);
        tl.to(this.sweepLight, { intensity: 0, duration: 0.3, ease: 'power2.out' }, 1.4);
        tl.to(this.logoTorus.scale, { x: 0, y: 0, z: 0, duration: 0.4, ease: 'power2.in' }, 1.8);
        tl.set(this.logoParticles, { visible: true }, 1.8);
        tl.to((this.logoParticles.material as THREE.PointsMaterial), { opacity: 1, duration: 0.2, ease: 'power2.out' }, 1.8);

        const particlePositions = this.logoParticles.geometry.attributes['position'];

        tl.to(particlePositions.array, {
            endArray: Array.from(this.generateExplodedPositions(particlePositions.array as Float32Array)),
            duration: 0.6,
            ease: 'power2.out',
            onUpdate: () => { particlePositions.needsUpdate = true; }
        }, 2.0);

        tl.to(particlePositions.array, {
            endArray: Array.from(this.generateBlobPositions(particlePositions.array as Float32Array)),
            duration: 0.8,
            ease: 'power3.inOut',
            onUpdate: () => { particlePositions.needsUpdate = true; }
        }, 2.6);

        tl.to((this.logoParticles.material as THREE.PointsMaterial), { opacity: 0, duration: 0.4, ease: 'power2.in' }, 3.0);
        tl.set(this.sphere, { visible: true }, 3.2);
        tl.to(this.sphere.scale, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'back.out(1.7)' }, 3.2);
        tl.to(this.ambientLight, { intensity: 0.5, duration: 0.6, ease: 'power2.out' }, 3.2);
        tl.to(this.pointLight1, { intensity: 2, duration: 0.6, ease: 'power2.out' }, 3.2);
        tl.to(this.pointLight2, { intensity: 2, duration: 0.6, ease: 'power2.out' }, 3.2);
        tl.to((this.backgroundParticles.material as THREE.PointsMaterial), { opacity: 0.6, duration: 0.8, ease: 'power2.out' }, 3.4);
        tl.to((this.midgroundParticles.material as THREE.PointsMaterial), { opacity: 0.6, duration: 0.8, ease: 'power2.out' }, 3.5);
        tl.to((this.foregroundParticles.material as THREE.PointsMaterial), { opacity: 0.6, duration: 0.8, ease: 'power2.out' }, 3.6);
    }

    private generateExplodedPositions(originalArray: Float32Array): Float32Array {
        const exploded = new Float32Array(originalArray.length);

        for (let i = 0; i < originalArray.length; i += 3) {
            const x = originalArray[i];
            const y = originalArray[i + 1];
            const z = originalArray[i + 2];

            const length = Math.sqrt(x * x + y * y + z * z);
            const factor = 3 + Math.random() * 2;

            exploded[i] = (x / length) * factor;
            exploded[i + 1] = (y / length) * factor;
            exploded[i + 2] = (z / length) * factor;
        }

        return exploded;
    }

    private generateBlobPositions(originalArray: Float32Array): Float32Array {
        const blob = new Float32Array(originalArray.length);

        for (let i = 0; i < originalArray.length; i += 3) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const radius = 1.2 + (Math.random() - 0.5) * 0.2;

            blob[i] = radius * Math.sin(phi) * Math.cos(theta);
            blob[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
            blob[i + 2] = radius * Math.cos(phi);
        }

        return blob;
    }

    public animateCameraToProjects(): void {
        const duration = 1.4;
        const progress = { value: 0 };

        gsap.to(progress, {
            value: 1,
            duration,
            ease: 'power2.inOut',
            onUpdate: () => {
                const point = this.cameraPath.getPoint(progress.value);
                this.camera.position.copy(point);
                this.camera.lookAt(this.sphere.position);
            }
        });
    }

    private animate(): void {
        this.ngZone.runOutsideAngular(() => {
            const loop = () => {
                this.animationId = requestAnimationFrame(loop);

                if (this.allowParallax) {
                    this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
                    this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;
                }

                if (this.sphere && this.introCompleted && !this.introPlaying) {
                    this.sphere.rotation.y += 0.002;
                    this.sphere.rotation.x += 0.001;

                    if (this.allowParallax) {
                        this.sphere.position.x = this.mouse.x * 0.04;
                        this.sphere.position.y = this.mouse.y * 0.04 - this.scrollProgress * 0.3;
                    }
                }

                if (this.allowParallax) {
                    if (this.backgroundParticles) {
                        this.backgroundParticles.rotation.y -= 0.0003;
                        this.backgroundParticles.position.x = this.mouse.x * 0.02;
                        this.backgroundParticles.position.y = this.mouse.y * 0.01 - this.scrollProgress * 0.1;
                    }

                    if (this.midgroundParticles) {
                        this.midgroundParticles.rotation.y -= 0.0005;
                        this.midgroundParticles.position.x = this.mouse.x * 0.04;
                        this.midgroundParticles.position.y = this.mouse.y * 0.04 - this.scrollProgress * 0.2;
                    }

                    if (this.foregroundParticles) {
                        this.foregroundParticles.rotation.y -= 0.0008;
                        this.foregroundParticles.position.x = this.mouse.x * 0.08;
                        this.foregroundParticles.position.y = this.mouse.y * 0.08 - this.scrollProgress * 0.5;
                    }
                }

                this.renderer.render(this.scene, this.camera);
            };
            loop();
        });
    }

    private onWindowResize(): void {
        if (!this.canvasRef) return;

        const canvas = this.canvasRef.nativeElement;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}
