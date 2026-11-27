import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';

function createParticleTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.28, 'rgba(186, 230, 253, 0.72)');
  gradient.addColorStop(0.65, 'rgba(59, 130, 246, 0.18)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function ThreeStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer | null = null;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      // Gracefully fall back to CSS volumetric backdrop if WebGL is unavailable
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070e, 0.045);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, isMobile ? 9.5 : 8.2);

    // Lighting — electric cyan, deep blue, and violet rim
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x22d3ee, 28, 26, 1.6);
    keyLight.position.set(4.5, 3.8, 5.2);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x3b82f6, 22, 26, 1.6);
    fillLight.position.set(-5.2, -2.5, 4.2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xa855f7, 24, 24, 1.6);
    rimLight.position.set(0.5, 4.5, -4.5);
    scene.add(rimLight);

    // 3D Geometric Cyber-Core Assembly
    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0.6 : 2.35, isMobile ? 1.15 : 0.15, -1.2);
    scene.add(coreGroup);

    const innerGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1630,
      emissive: 0x0e2a4d,
      emissiveIntensity: 0.65,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
      flatShading: true,
      transparent: true,
      opacity: 0.92,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    const ringOneGeo = new THREE.TorusGeometry(2.05, 0.014, 12, isMobile ? 64 : 110);
    const ringOneMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.48,
    });
    const ringOne = new THREE.Mesh(ringOneGeo, ringOneMat);
    ringOne.rotation.set(Math.PI * 0.36, Math.PI * 0.18, 0);
    coreGroup.add(ringOne);

    const ringTwoGeo = new THREE.TorusGeometry(2.42, 0.011, 12, isMobile ? 64 : 110);
    const ringTwoMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.36,
    });
    const ringTwo = new THREE.Mesh(ringTwoGeo, ringTwoMat);
    ringTwo.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    coreGroup.add(ringTwo);

    // Atmospheric Particle Nebula
    const particleCount = isMobile ? 180 : 460;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0xa855f7),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.random() * 11.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = (Math.random() - 0.5) * 11;
      positions[i3 + 2] = radius * Math.cos(phi) - 3.2;

      const color = palette[i % palette.length];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTexture = createParticleTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.17,
      map: particleTexture || undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleCloud);

    // Scroll & pointer interpolation targets
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothScroll = 0;
    let animId = 0;

    const clock = new THREE.Clock();

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleResize = () => {
      if (!renderer) return;
      const mobileNow = window.innerWidth < 768;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, mobileNow ? 1.35 : 1.75)
      );
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const renderFrame = () => {
      if (!renderer) return;

      const elapsed = clock.getElapsedTime();
      const targetScroll = getScrollProgress();
      smoothScroll += (targetScroll - smoothScroll) * 0.065;
      smoothPointerX += (pointerX - smoothPointerX) * 0.05;
      smoothPointerY += (pointerY - smoothPointerY) * 0.05;

      // Scroll-choreographed 3D arc across portfolio sections
      const basePosX = isMobile ? 0.5 : 2.35 - smoothScroll * 3.8;
      const basePosY = isMobile ? 1.1 : 0.15 - Math.sin(smoothScroll * Math.PI) * 0.85;
      const basePosZ = -1.2 - Math.sin(smoothScroll * Math.PI) * 1.1;

      coreGroup.position.set(basePosX, basePosY, basePosZ);
      coreGroup.scale.setScalar(1 - smoothScroll * 0.14);

      innerMesh.rotation.y = elapsed * 0.22 + smoothScroll * Math.PI * 1.4;
      innerMesh.rotation.x = elapsed * 0.14 + smoothScroll * 0.9;

      cageMesh.rotation.y = -elapsed * 0.16 - smoothScroll * Math.PI * 1.1;
      cageMesh.rotation.z = elapsed * 0.09;

      ringOne.rotation.z = elapsed * 0.25 + smoothScroll * 1.6;
      ringTwo.rotation.x = -Math.PI * 0.28 + smoothScroll * 1.2;
      ringTwo.rotation.y = elapsed * 0.18 + Math.PI * 0.42;

      particleCloud.rotation.y = elapsed * 0.025 + smoothScroll * 0.45;
      particleCloud.rotation.x = smoothScroll * 0.2;

      camera.position.x = smoothPointerX * 0.45;
      camera.position.y = smoothPointerY * 0.32;
      camera.lookAt(0, 0, -1.2);

      renderer.render(scene, camera);

      if (!reducedMotion && !document.hidden) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        window.cancelAnimationFrame(animId);
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      innerGeo.dispose();
      innerMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringOneGeo.dispose();
      ringOneMat.dispose();
      ringTwoGeo.dispose();
      ringTwoMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTexture?.dispose();

      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
