/* ==========================================
   Dream Fit - Three.js 3D Scene
   Interactive 3D Background Elements
   ========================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

class GymScene {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.dumbbell = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetX = 0;
    this.targetY = 0;
    
    this.init();
    this.createLighting();
    this.createParticles();
    this.create3DDumbbell();
    this.addEventListeners();
    this.animate();
  }
  
  init() {
    // Create scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x0a0a0a, 10, 50);
    
    // Create camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 15;
    
    // Create renderer
    const canvas = document.getElementById('three-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Performance optimization
    this.renderer.setClearColor(0x0a0a0a, 1);
  }
  
  createLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambientLight);
    
    // Gold directional light (main)
    const goldLight = new THREE.DirectionalLight(0xFFD700, 1.5);
    goldLight.position.set(5, 5, 5);
    this.scene.add(goldLight);
    
    // Secondary gold light
    const goldLight2 = new THREE.DirectionalLight(0xF4C542, 0.8);
    goldLight2.position.set(-5, -5, 5);
    this.scene.add(goldLight2);
    
    // Point light that follows mouse
    this.mouseLight = new THREE.PointLight(0xFFD700, 1, 20);
    this.mouseLight.position.set(0, 0, 5);
    this.scene.add(this.mouseLight);
  }
  
  createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 50;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      color: 0xFFD700,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    
    this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
    this.scene.add(this.particles);
  }
  
  create3DDumbbell() {
    const dumbbellGroup = new THREE.Group();
    
    // Material for dumbbell - metallic gold
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xFFD700,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xF4C542,
      emissiveIntensity: 0.2
    });
    
    const blackMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.7,
      roughness: 0.4
    });
    
    // Bar (handle)
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 4, 16),
      blackMaterial
    );
    bar.rotation.z = Math.PI / 2;
    dumbbellGroup.add(bar);
    
    // Left weight plate
    const leftPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 0.3, 32),
      goldMaterial
    );
    leftPlate.rotation.z = Math.PI / 2;
    leftPlate.position.x = -2;
    dumbbellGroup.add(leftPlate);
    
    // Right weight plate
    const rightPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 0.3, 32),
      goldMaterial
    );
    rightPlate.rotation.z = Math.PI / 2;
    rightPlate.position.x = 2;
    dumbbellGroup.add(rightPlate);
    
    // Add smaller plates for detail
    for(let i = 0; i < 2; i++) {
      const side = i === 0 ? -1.7 : 1.7;
      const smallPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 0.2, 32),
        goldMaterial
      );
      smallPlate.rotation.z = Math.PI / 2;
      smallPlate.position.x = side;
      dumbbellGroup.add(smallPlate);
    }
    
    // Position and scale
    dumbbellGroup.position.set(0, 0, 0);
    dumbbellGroup.scale.set(1.2, 1.2, 1.2);
    
    this.dumbbell = dumbbellGroup;
    this.scene.add(dumbbellGroup);
  }
  
  addEventListeners() {
    // Mouse move for interactive lighting
    document.addEventListener('mousemove', (event) => {
      this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }
  
  animate() {
    requestAnimationFrame(() => this.animate());
    
    // Smooth mouse following
    this.targetX = this.mouseX * 5;
    this.targetY = this.mouseY * 5;
    
    // Rotate particles slowly
    if(this.particles) {
      this.particles.rotation.y += 0.001;
      this.particles.rotation.x += 0.0005;
    }
    
    // Rotate and move dumbbell
    if(this.dumbbell) {
      this.dumbbell.rotation.x += 0.005;
      this.dumbbell.rotation.y += 0.01;
      
      // Subtle floating motion
      this.dumbbell.position.y = Math.sin(Date.now() * 0.001) * 0.5;
      
      // Follow mouse slightly
      this.dumbbell.position.x += (this.targetX - this.dumbbell.position.x) * 0.02;
      this.dumbbell.position.y += (this.targetY - this.dumbbell.position.y) * 0.02;
    }
    
    // Move mouse light
    if(this.mouseLight) {
      this.mouseLight.position.x += (this.targetX - this.mouseLight.position.x) * 0.05;
      this.mouseLight.position.y += (this.targetY - this.mouseLight.position.y) * 0.05;
    }
    
    this.renderer.render(this.scene, this.camera);
  }
  
  dispose() {
    // Clean up resources
    this.renderer.dispose();
    this.scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose();
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
  }
}

// Initialize the scene when DOM is ready
let gymScene;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    gymScene = new GymScene();
  });
} else {
  gymScene = new GymScene();
}

// Export for potential external use
export default GymScene;
