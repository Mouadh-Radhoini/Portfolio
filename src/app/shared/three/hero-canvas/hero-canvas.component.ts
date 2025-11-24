import { Component, ElementRef, OnInit, ViewChild, AfterViewInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
    selector: 'app-hero-canvas',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './hero-canvas.component.html',
    styleUrls: ['./hero-canvas.component.scss']
})
export class HeroCanvasComponent implements AfterViewInit, OnDestroy {
    @ViewChild('canvasContainer') canvasContainer!: ElementRef;

    private renderer!: THREE.WebGLRenderer;
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private mesh!: THREE.Mesh;
    private animationId!: number;

    constructor(private ngZone: NgZone) { }

    ngAfterViewInit(): void {
        this.initThree();
        this.animate();
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }

    ngOnDestroy(): void {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        window.removeEventListener('resize', this.onWindowResize.bind(this));
        if (this.renderer) {
            this.renderer.dispose();
        }
    }

    private initThree(): void {
        const width = this.canvasContainer.nativeElement.clientWidth;
        const height = this.canvasContainer.nativeElement.clientHeight;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.z = 5;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(width, height);
        this.canvasContainer.nativeElement.appendChild(this.renderer.domElement);

        // Geometry - Icosahedron
        const geometry = new THREE.IcosahedronGeometry(2, 0);
        const material = new THREE.MeshStandardMaterial({
            color: 0x6366f1, // Indigo 500
            wireframe: true,
            roughness: 0.5,
            metalness: 0.1
        });
        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffffff, 1);
        pointLight.position.set(10, 10, 10);
        this.scene.add(pointLight);
    }

    private animate(): void {
        this.ngZone.runOutsideAngular(() => {
            const loop = () => {
                this.animationId = requestAnimationFrame(loop);

                if (this.mesh) {
                    this.mesh.rotation.x += 0.005;
                    this.mesh.rotation.y += 0.005;
                }

                this.renderer.render(this.scene, this.camera);
            };
            loop();
        });
    }

    private onWindowResize(): void {
        if (!this.canvasContainer) return;

        const width = this.canvasContainer.nativeElement.clientWidth;
        const height = this.canvasContainer.nativeElement.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}
