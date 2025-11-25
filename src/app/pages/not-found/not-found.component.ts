import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ThemeService } from '../../core/services/theme.service';

@Component({
    selector: 'app-not-found',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './not-found.component.html',
    styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent implements AfterViewInit, OnDestroy {
    @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

    private themeService = inject(ThemeService);
    private scene!: THREE.Scene;
    private camera!: THREE.PerspectiveCamera;
    private renderer!: THREE.WebGLRenderer;
    private blob!: THREE.Mesh;
    private leftEye!: THREE.Mesh;
    private rightEye!: THREE.Mesh;
    private animationId: number | null = null;
    private mouse = new THREE.Vector2();
    private time = 0;

    // Shader uniforms
    private blobUniforms = {
        time: { value: 0 },
        colorA: { value: new THREE.Color('#6bdcff') },
        colorB: { value: new THREE.Color('#c79bff') },
        colorC: { value: new THREE.Color('#ff6ec4') }
    };

    ngAfterViewInit() {
        this.initThree();
        this.createBlob();
        this.createEyes();
        this.setupLighting();
        this.setupEventListeners();
        this.animate();
        this.introAnimation();
    }

    ngOnDestroy() {
        if (this.animationId) cancelAnimationFrame(this.animationId);
        window.removeEventListener('resize', this.onResize);
        window.removeEventListener('mousemove', this.onMouseMove);

        // Cleanup Three.js
        this.blob?.geometry.dispose();
        (this.blob?.material as THREE.Material)?.dispose();
        this.leftEye?.geometry.dispose();
        (this.leftEye?.material as THREE.Material)?.dispose();
        this.rightEye?.geometry.dispose();
        (this.rightEye?.material as THREE.Material)?.dispose();
        this.renderer?.dispose();
    }

    private initThree() {
        const canvas = this.canvasRef.nativeElement;
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / 550, 0.1, 1000);
        this.camera.position.z = 8;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, Math.min(650, window.innerHeight * 0.6));
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    private createBlob() {
        // Vertex shader with noise displacement
        const vertexShader = `
      uniform float time;
      varying vec3 vNormal;
      varying vec3 vPosition;
      
      // Simplex 3D Noise
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      
      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        
        vec3 x1 = x0 - i1 + 1.0 * C.xxx;
        vec3 x2 = x0 - i2 + 2.0 * C.xxx;
        vec3 x3 = x0 - 1. + 3.0 * C.xxx;
        
        i = mod(i, 289.0);
        vec4 p = permute(permute(permute(
          i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
          
        float n_ = 1.0/7.0;
        vec3 ns = n_ * D.wyz - D.xzx;
        
        vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
        
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        
        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        
        vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;
        
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }
      
      void main() {
        vNormal = normal;
        vPosition = position;
        
        // Animated noise displacement
        float noise = snoise(position * 0.5 + time * 0.3);
        float noise2 = snoise(position * 0.8 + time * 0.2);
        
        vec3 newPosition = position + normal * (noise * 0.3 + noise2 * 0.2);
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `;

        // Fragment shader with holographic gradient
        const fragmentShader = `
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      uniform float time;
      
      varying vec3 vNormal;
      varying vec3 vPosition;
      
      void main() {
        vec3 viewDirection = normalize(cameraPosition - vPosition);
        float fresnel = pow(1.0 - dot(viewDirection, vNormal), 2.0);
        
        // Animated gradient
        float gradient = (vPosition.y + 1.0) * 0.5;
        float timeOffset = sin(time * 0.5) * 0.5 + 0.5;
        
        vec3 color = mix(colorA, colorB, gradient);
        color = mix(color, colorC, fresnel * 0.5);
        color = mix(color, colorC, timeOffset * 0.2);
        
        gl_FragColor = vec4(color, 1.0);
      }
    `;

        const geometry = new THREE.SphereGeometry(2, 64, 64);
        const material = new THREE.ShaderMaterial({
            uniforms: this.blobUniforms,
            vertexShader,
            fragmentShader,
            side: THREE.DoubleSide
        });

        this.blob = new THREE.Mesh(geometry, material);
        this.blob.scale.set(0, 0, 0); // Start at 0 for intro animation
        this.scene.add(this.blob);
    }

    private createEyes() {
        const eyeGeometry = new THREE.SphereGeometry(0.15, 32, 32);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0x6bdcff,
            emissiveIntensity: 2,
            metalness: 0.8,
            roughness: 0.2
        });

        this.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.leftEye.position.set(-0.5, 0.3, 1.8);
        this.leftEye.scale.set(0, 0, 0); // Start at 0 for intro
        this.blob.add(this.leftEye);

        this.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial.clone());
        this.rightEye.position.set(0.5, 0.3, 1.8);
        this.rightEye.scale.set(0, 0, 0); // Start at 0 for intro
        this.blob.add(this.rightEye);
    }

    private setupLighting() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x6bdcff, 1.5, 20);
        pointLight1.position.set(5, 5, 5);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xc79bff, 1, 20);
        pointLight2.position.set(-5, -3, 5);
        this.scene.add(pointLight2);
    }

    private setupEventListeners() {
        window.addEventListener('resize', this.onResize);
        window.addEventListener('mousemove', this.onMouseMove);
    }

    private onResize = () => {
        this.camera.aspect = window.innerWidth / Math.min(650, window.innerHeight * 0.6);
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, Math.min(650, window.innerHeight * 0.6));
    };

    private onMouseMove = (event: MouseEvent) => {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    private introAnimation() {
        // Blob bounce in
        gsap.to(this.blob.scale, {
            x: 1.1,
            y: 1.1,
            z: 1.1,
            duration: 0.8,
            ease: 'back.out(1.7)',
            onComplete: () => {
                gsap.to(this.blob.scale, {
                    x: 1,
                    y: 1,
                    z: 1,
                    duration: 0.3,
                    ease: 'power2.inOut'
                });
            }
        });

        // Eyes fade in
        gsap.to([this.leftEye.scale, this.rightEye.scale], {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.5,
            delay: 0.6,
            ease: 'back.out(2)'
        });

        // Idle bobbing animation
        gsap.to(this.blob.position, {
            y: 0.3,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    }

    private animate = () => {
        this.animationId = requestAnimationFrame(this.animate);
        this.time += 0.016;

        // Update shader time
        this.blobUniforms.time.value = this.time;

        // Breathing animation
        const breathScale = 0.95 + Math.sin(this.time * 1.5) * 0.05;
        this.blob.scale.setScalar(breathScale);

        // Mouse parallax
        const targetRotationY = this.mouse.x * 0.2;
        const targetRotationX = this.mouse.y * 0.15;

        this.blob.rotation.y += (targetRotationY - this.blob.rotation.y) * 0.05;
        this.blob.rotation.x += (targetRotationX - this.blob.rotation.x) * 0.05;

        // Eye tracking
        if (this.leftEye && this.rightEye) {
            const eyeTargetX = this.mouse.x * 0.1;
            const eyeTargetY = this.mouse.y * 0.1;

            this.leftEye.position.x = -0.5 + eyeTargetX;
            this.leftEye.position.y = 0.3 + eyeTargetY;

            this.rightEye.position.x = 0.5 + eyeTargetX;
            this.rightEye.position.y = 0.3 + eyeTargetY;
        }

        // Slow rotation for life-like feel
        this.blob.rotation.z += 0.001;

        this.renderer.render(this.scene, this.camera);
    };
}
