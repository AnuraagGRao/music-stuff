import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * A static particle backdrop for the music player.
 */
export function SonicStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: window.devicePixelRatio < 2,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0a0a0f, 8, 65);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 16);

    // 1. Fibonacci Spiral Particle Galaxy
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x10b981);
    const color2 = new THREE.Color(0x94a3b8);

    for (let i = 0; i < particleCount; i++) {
      const phi = i * 0.1375; // golden angle
      const r = Math.sqrt(i) * 0.65 + 1.2;
      positions[i * 3] = Math.cos(phi) * r;
      positions[i * 3 + 1] = Math.sin(phi) * r;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - (i * 0.08);

      const mixed = color1.clone().lerp(color2, i / particleCount);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      vertexColors: true,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
    });
    const galaxy = new THREE.Points(particleGeo, particleMat);
    scene.add(galaxy);

    // 2. Concentric Frequency Rings (Turntable Stator)
    const ringGroup = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });

    for (let i = 1; i <= 4; i++) {
      const ringGeo = new THREE.RingGeometry(i * 2.4, i * 2.42, 48);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.5;
      ringMesh.position.y = -3;
      ringGroup.add(ringMesh);
    }
    scene.add(ringGroup);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', handleResize);
    renderer.render(scene, camera);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-30"
      aria-hidden="true"
    />
  );
}
