import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference';
import { useSceneControl } from '../context/SceneControlContext';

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
  const { coreMode, accentHint } = useSceneControl();

  const modeRef = useRef(coreMode);
  const accentRef = useRef(accentHint);

  useEffect(() => {
    modeRef.current = coreMode;
  }, [coreMode]);

  useEffect(() => {
    accentRef.current = accentHint;
  }, [accentHint]);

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
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.3 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060c, 0.045);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, isMobile ? 9.6 : 8.2);

    // Dynamic lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.7);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x22d3ee, 30, 26, 1.6);
    keyLight.position.set(4.5, 3.8, 5.2);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x3b82f6, 22, 26, 1.6);
    fillLight.position.set(-5.2, -2.5, 4.2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xa855f7, 24, 24, 1.6);
    rimLight.position.set(0.5, 4.5, -4.5);
    scene.add(rimLight);

    // Explodable Precision 3D Engineering Assembly
    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0.65 : 2.35, isMobile ? 1.1 : 0.12, -1.2);
    scene.add(coreGroup);

    // 1. Central Processor Crystal
    const innerGeo = new THREE.OctahedronGeometry(0.92, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1630,
      emissive: 0x0d2b4f,
      emissiveIntensity: 0.72,
      metalness: 0.76,
      roughness: 0.18,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12,
      flatShading: true,
      transparent: true,
      opacity: 0.94,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    // 2. Faceted Mid Geodesic Shell
    const shellGeo = new THREE.IcosahedronGeometry(1.36, 1);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x162442,
      emissive: 0x112a52,
      emissiveIntensity: 0.35,
      metalness: 0.65,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    coreGroup.add(shellMesh);

    // 3. Outer Telemetry Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.74, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    // 4. Dual Gimbal Rings
    const ringSegments = isMobile ? 56 : 110;
    const ringOneGeo = new THREE.TorusGeometry(2.08, 0.014, 12, ringSegments);
    const ringOneMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.52,
    });
    const ringOne = new THREE.Mesh(ringOneGeo, ringOneMat);
    ringOne.rotation.set(Math.PI * 0.36, Math.PI * 0.18, 0);
    coreGroup.add(ringOne);

    const ringTwoGeo = new THREE.TorusGeometry(2.44, 0.011, 12, ringSegments);
    const ringTwoMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.4,
    });
    const ringTwo = new THREE.Mesh(ringTwoGeo, ringTwoMat);
    ringTwo.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.2);
    coreGroup.add(ringTwo);

    // 5. Orbiting Circuit Satellite Nodes (for Exploded Tech Callout feeling)
    const nodeGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const nodeMatCyan = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const nodeMatPurple = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const nodeDirs = [
      new THREE.Vector3(1, 0.4, 0.2),
      new THREE.Vector3(-1, -0.4, -0.2),
      new THREE.Vector3(0.2, 1, -0.4),
      new THREE.Vector3(-0.2, -1, 0.4),
      new THREE.Vector3(0.4, -0.3, 1),
      new THREE.Vector3(-0.4, 0.3, -1),
    ];
    const satelliteNodes = nodeDirs.map((dir, i) => {
      const mesh = new THREE.Mesh(
        nodeGeo,
        i % 2 === 0 ? nodeMatCyan : nodeMatPurple
      );
      mesh.userData.dir = dir.clone().normalize();
      coreGroup.add(mesh);
      return mesh;
    });

    // 6. Atmospheric Particle Field
    const particleCount = isMobile ? 160 : 440;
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

    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothScroll = 0;
    let smoothExplode = 0;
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
        Math.min(window.devicePixelRatio || 1, mobileNow ? 1.3 : 1.75)
      );
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const targetCyan = new THREE.Color(0x22d3ee);
    const targetBlue = new THREE.Color(0x3b82f6);
    const targetPurple = new THREE.Color(0xa855f7);

    const renderFrame = () => {
      if (!renderer) return;

      const elapsed = clock.getElapsedTime();
      const targetScroll = getScrollProgress();
      smoothScroll += (targetScroll - smoothScroll) * 0.065;
      smoothPointerX += (pointerX - smoothPointerX) * 0.055;
      smoothPointerY += (pointerY - smoothPointerY) * 0.055;

      const mode = modeRef.current;
      const targetExplode =
        mode === 'exploded' ? 1 : 0.18 * Math.sin(smoothScroll * Math.PI);
      smoothExplode += (targetExplode - smoothExplode) * 0.07;

      // Wireframe vs physical shader transitions
      const isWire = mode === 'wireframe';
      innerMat.wireframe = isWire;
      innerMat.opacity = isWire ? 0.65 : 0.94;
      cageMat.opacity = isWire ? 0.48 : 0.2;
      shellMat.opacity = isWire ? 0.6 : 0.42;

      // Dynamic keyLight hue reacting smoothly to active interactive hint
      const desiredColor =
        accentRef.current === 'purple'
          ? targetPurple
          : accentRef.current === 'blue'
            ? targetBlue
            : targetCyan;
      keyLight.color.lerp(desiredColor, 0.06);

      // Scroll-choreographed 3D path
      const basePosX = isMobile ? 0.6 : 2.35 - smoothScroll * 3.75;
      const basePosY = isMobile ? 1.05 : 0.12 - Math.sin(smoothScroll * Math.PI) * 0.78;
      const basePosZ = -1.2 - Math.sin(smoothScroll * Math.PI) * 1.15;

      coreGroup.position.set(basePosX, basePosY, basePosZ);
      coreGroup.scale.setScalar(1 - smoothScroll * 0.12);

      // Exploded radial expansion
      innerMesh.rotation.y = elapsed * 0.24 + smoothScroll * Math.PI * 1.4;
      innerMesh.rotation.x = elapsed * 0.15 + smoothScroll * 0.9;
      innerMesh.scale.setScalar(1 - smoothExplode * 0.08);

      shellMesh.scale.setScalar(1 + smoothExplode * 0.34);
      shellMesh.rotation.y = -elapsed * 0.18 - smoothScroll * Math.PI;
      shellMesh.rotation.z = elapsed * 0.09;

      cageMesh.scale.setScalar(1 + smoothExplode * 0.56);
      cageMesh.rotation.y = elapsed * 0.11 + smoothScroll * 1.1;

      ringOne.scale.setScalar(1 + smoothExplode * 0.25);
      ringOne.position.z = smoothExplode * 0.45;
      ringOne.rotation.z = elapsed * 0.26 + smoothScroll * 1.6;

      ringTwo.scale.setScalar(1 + smoothExplode * 0.35);
      ringTwo.position.z = -smoothExplode * 0.45;
      ringTwo.rotation.x = -Math.PI * 0.28 + smoothScroll * 1.25;
      ringTwo.rotation.y = elapsed * 0.18 + Math.PI * 0.42;

      satelliteNodes.forEach((node, idx) => {
        const dir = node.userData.dir as THREE.Vector3;
        const dist = 1.65 + smoothExplode * 0.95 + Math.sin(elapsed * 1.2 + idx) * 0.08;
        node.position.copy(dir).multiplyScalar(dist);
      });

      particleCloud.rotation.y = elapsed * 0.024 + smoothScroll * 0.45;
      particleCloud.rotation.x = smoothScroll * 0.22;

      camera.position.x = smoothPointerX * 0.48;
      camera.position.y = smoothPointerY * 0.34;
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
      shellGeo.dispose();
      shellMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringOneGeo.dispose();
      ringOneMat.dispose();
      ringTwoGeo.dispose();
      ringTwoMat.dispose();
      nodeGeo.dispose();
      nodeMatCyan.dispose();
      nodeMatPurple.dispose();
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
