import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'motion/react';
import { Rotate3d, Volume2, Sparkles, Shield, Zap, Eye } from 'lucide-react';

interface ThreeProductViewerProps {
  onAddToCart?: () => void;
}

export const ThreeProductViewer: React.FC<ThreeProductViewerProps> = ({ onAddToCart }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedFinish, setSelectedFinish] = useState<'obsidian' | 'amethyst' | 'gold'>('obsidian');
  const [isVibrating, setIsVibrating] = useState(false);
  const [vibeMode, setVibeMode] = useState<number>(1);

  const materialsRef = useRef<{ [key: string]: THREE.MeshPhysicalMaterial }>({});
  const mainMeshRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b0d, 0.15);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.5);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mountRef.current.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffdfa9, 2.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const purpleFillLight = new THREE.DirectionalLight(0x8b5cf6, 3.0);
    purpleFillLight.position.set(-4, -2, -3);
    scene.add(purpleFillLight);

    const pointLight = new THREE.PointLight(0xd4af37, 2, 10);
    pointLight.position.set(0, 1, 2);
    scene.add(pointLight);

    // 5. Materials definition
    const matObsidian = new THREE.MeshPhysicalMaterial({
      color: 0x121216,
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      reflectivity: 0.9,
    });

    const matAmethyst = new THREE.MeshPhysicalMaterial({
      color: 0x4c1d95,
      roughness: 0.2,
      metalness: 0.2,
      clearcoat: 0.9,
      reflectivity: 0.9,
    });

    const matGold = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      roughness: 0.1,
      metalness: 0.95,
      clearcoat: 1.0,
      reflectivity: 1.0,
    });

    const matBrassRing = new THREE.MeshStandardMaterial({
      color: 0xe5c158,
      metalness: 0.9,
      roughness: 0.15,
    });

    materialsRef.current = {
      obsidian: matObsidian,
      amethyst: matAmethyst,
      gold: matGold,
    };

    // 6. Build 3D Sculptural Wand Massager Group
    const productGroup = new THREE.Group();

    // Main Shaft Curve Geometry (Torus / Cylinder blended)
    const shaftGeo = new THREE.CylinderGeometry(0.28, 0.35, 2.6, 64, 64);
    const shaftMesh = new THREE.Mesh(shaftGeo, matObsidian);
    shaftMesh.rotation.z = -0.15;
    productGroup.add(shaftMesh);

    // Ergonomic Precision Tip Head (Smooth Sphere/Oval)
    const headGeo = new THREE.SphereGeometry(0.48, 64, 64);
    headGeo.scale(1, 1.2, 0.85);
    const headMesh = new THREE.Mesh(headGeo, matObsidian);
    headMesh.position.set(-0.2, 1.45, 0);
    productGroup.add(headMesh);

    // Luxury 24K Gold Accent Ring
    const ringGeo = new THREE.TorusGeometry(0.36, 0.04, 32, 64);
    const ringMesh = new THREE.Mesh(ringGeo, matBrassRing);
    ringMesh.position.set(-0.08, 0.7, 0);
    ringMesh.rotation.x = Math.PI / 2;
    productGroup.add(ringMesh);

    // Base Control Ring
    const baseGeo = new THREE.CylinderGeometry(0.28, 0.22, 0.5, 64);
    const baseMesh = new THREE.Mesh(baseGeo, matBrassRing);
    baseMesh.position.set(0.18, -1.4, 0);
    productGroup.add(baseMesh);

    scene.add(productGroup);
    mainMeshRef.current = productGroup;

    // 7. Mouse Orbit interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !mainMeshRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      mainMeshRef.current.rotation.y += deltaX * 0.008;
      mainMeshRef.current.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // 8. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (mainMeshRef.current) {
        if (!isDragging) {
          mainMeshRef.current.rotation.y += 0.005;
          mainMeshRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.08;
        }

        // Vibration wobble & pulse lighting if active
        if (isVibrating) {
          const freq = vibeMode === 1 ? 40 : vibeMode === 2 ? 65 : 90;
          const amplitude = vibeMode === 1 ? 0.02 : vibeMode === 2 ? 0.035 : 0.05;

          mainMeshRef.current.position.x = Math.sin(elapsedTime * freq) * amplitude;
          mainMeshRef.current.position.z = Math.cos(elapsedTime * freq) * amplitude;

          pointLight.intensity = 2 + Math.sin(elapsedTime * 20) * 1.2;
        } else {
          mainMeshRef.current.position.x = 0;
          mainMeshRef.current.position.z = 0;
          pointLight.intensity = 2;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update materials when selectedFinish changes
  useEffect(() => {
    if (!mainMeshRef.current || !materialsRef.current[selectedFinish]) return;
    const targetMat = materialsRef.current[selectedFinish];

    mainMeshRef.current.children.forEach((child) => {
      if (child instanceof THREE.Mesh && child.geometry instanceof THREE.CylinderGeometry) {
        child.material = targetMat;
      }
      if (child instanceof THREE.Mesh && child.geometry instanceof THREE.SphereGeometry) {
        child.material = targetMat;
      }
    });
  }, [selectedFinish]);

  return (
    <div className="relative w-full rounded-3xl bg-[#0E0E12] border border-white/10 overflow-hidden shadow-2xl p-6 md:p-8">
      {/* Background ambient light orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: 3D Canvas Box */}
        <div className="lg:col-span-7 h-[360px] sm:h-[450px] relative rounded-2xl bg-[#08080A]/60 border border-white/5 cursor-grab active:cursor-grabbing overflow-hidden">
          <div ref={mountRef} className="w-full h-full" />

          {/* 3D Drag Indicator Badge */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs text-neutral-300 flex items-center gap-2 pointer-events-none">
            <Rotate3d className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Drag to rotate 360°</span>
          </div>

          {/* Active Vibration Wave Overlay */}
          {isVibrating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-purple-950/80 backdrop-blur-md border border-purple-500/30 text-xs text-purple-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-amber-400 animate-bounce" />
                <span>
                  WhisperQuiet™ SonicPulse Mode <strong>#{vibeMode}</strong> Active (&lt;32dB)
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-3 bg-amber-400 animate-pulse rounded-full" />
                <span className="w-1.5 h-5 bg-purple-400 animate-pulse delay-75 rounded-full" />
                <span className="w-1.5 h-2 bg-indigo-400 animate-pulse delay-150 rounded-full" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Column: Controls & Product Specs */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-xs font-medium text-amber-300 uppercase tracking-widest mb-3">
              <Eye className="w-3.5 h-3.5" /> Interactive 3D Showcase
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
              AURA Arc Reserve <span className="font-serif italic text-amber-200 font-normal">3D Studio</span>
            </h3>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Experience the sculptural contours, medical-grade velvet silicone, and 24K gold accents before ordering.
            </p>
          </div>

          {/* Color Finish Selector */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 block mb-3">
              Select Finish & Color
            </label>
            <div className="flex items-center gap-3">
              {[
                { id: 'obsidian', label: 'Obsidian Black', hex: '#121216' },
                { id: 'amethyst', label: 'Midnight Amethyst', hex: '#4C1D95' },
                { id: 'gold', label: '24K Gold Reserve', hex: '#D4AF37' },
              ].map((finish) => (
                <button
                  key={finish.id}
                  onClick={() => setSelectedFinish(finish.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs transition-all ${
                    selectedFinish === finish.id
                      ? 'bg-white/10 border-amber-400 text-white shadow-lg'
                      : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:border-white/20'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: finish.hex }} />
                  <span>{finish.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Vibration Wave Simulator Controls */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-300 font-medium">
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-purple-400" /> Test SonicPulse™ Modes
              </span>
              <span className="text-neutral-400">
                {isVibrating ? `Frequency Level ${vibeMode}` : 'Paused'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setVibeMode(mode);
                    setIsVibrating(true);
                  }}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                    isVibrating && vibeMode === mode
                      ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-900/40'
                      : 'bg-black/40 border-white/10 text-neutral-400 hover:text-white'
                  }`}
                >
                  Mode 0{mode} {mode === 1 ? 'Gentle' : mode === 2 ? 'Rhythmic' : 'Pulse'}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsVibrating(!isVibrating)}
              className="w-full py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-neutral-200 transition-all font-medium"
            >
              {isVibrating ? 'Pause Vibration Wave' : 'Simulate Vibration Frequency'}
            </button>
          </div>

          {/* Quick Specs Pill Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-neutral-500 block text-[10px] uppercase">Noise Level</span>
              <span className="text-white font-medium">&lt; 32 dB (Ultra Silent)</span>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-neutral-500 block text-[10px] uppercase">Waterproof Rating</span>
              <span className="text-white font-medium">IPX7 Submersible</span>
            </div>
          </div>

          {/* Add to Cart CTA */}
          {onAddToCart && (
            <button
              onClick={onAddToCart}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B0B0D] font-bold text-sm tracking-wide transition-all shadow-xl shadow-amber-500/20 active:scale-95 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Add AURA Arc Reserve to Bag — $189
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
