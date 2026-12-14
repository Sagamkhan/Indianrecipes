/**
 * SpiceBowlScene — procedural 3D hero scene for Zaayka.
 *
 * 100% offline: every shape is generated in code, lighting is baked with
 * drei <Lightformer> environments (no HDR/CDN downloads), so the scene works
 * inside the PWA without network access.
 *
 * Stack: three.js + @react-three/fiber + @react-three/drei +
 *        @react-three/postprocessing + custom GLSL-ready Vite setup.
 */

import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  OrbitControls,
  RoundedBox,
  Sparkles,
  useGLTF,
} from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { SPICE_PALETTES } from '../data/spicePalettes';

/* Allow future compressed .glb models to load from the local /draco folder. */
try {
  useGLTF.setDecoderPath('/draco/');
} catch {
  /* noop */
}

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

function useStarAniseGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    const spokes = 8;
    const steps = spokes * 2;
    for (let i = 0; i <= steps; i += 1) {
      const angle = (i / steps) * Math.PI * 2 - Math.PI / 2;
      const radius = i % 2 === 0 ? 0.46 : 0.17;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSize: 0.035,
      bevelThickness: 0.035,
      bevelSegments: 2,
      curveSegments: 2,
    });
    geometry.center();
    geometry.rotateX(-Math.PI / 2);
    return geometry;
  }, []);
}

const bowlProfile = [
  [0.0, -0.62],
  [0.5, -0.66],
  [0.86, -0.6],
  [1.12, -0.32],
  [1.3, 0.08],
  [1.42, 0.34],
  [1.46, 0.44],
  [1.4, 0.48],
  [1.24, 0.42],
  [0.98, 0.02],
  [0.62, -0.3],
  [0.0, -0.4],
];

function CopperBowl({ accent }) {
  const points = useMemo(
    () => bowlProfile.map(([x, y]) => new THREE.Vector2(x, y)),
    []
  );

  return (
    <group>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[points, 96]} />
        <meshPhysicalMaterial
          color="#B8703A"
          metalness={1}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.18}
          envMapIntensity={1.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* polished rim */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.45, 0]}>
        <torusGeometry args={[1.44, 0.045, 20, 96]} />
        <meshStandardMaterial
          color={accent}
          metalness={1}
          roughness={0.18}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* base ring */}
      <mesh position={[0, -0.63, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.09, 48]} />
        <meshStandardMaterial color="#5B3418" metalness={0.9} roughness={0.35} />
      </mesh>
    </group>
  );
}

function CurrySurface({ palette }) {
  return (
    <mesh position={[0, 0.2, 0]} scale={[1, 0.22, 1]}>
      <sphereGeometry args={[1.18, 72, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <MeshDistortMaterial
        color={palette.curry}
        emissive={palette.glow}
        emissiveIntensity={0.22}
        roughness={0.34}
        metalness={0.08}
        distort={0.16}
        speed={1.15}
      />
    </mesh>
  );
}

function FloatingSpices({ palette }) {
  const starGeometry = useStarAniseGeometry();
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={groupRef}>
      {/* Star anise */}
      <Float speed={1.4} rotationIntensity={1.6} floatIntensity={1.1}>
        <mesh geometry={starGeometry} position={[-1.65, 0.95, 0.2]} scale={0.72}>
          <meshStandardMaterial
            color="#8A5A2B"
            metalness={0.55}
            roughness={0.45}
            emissive="#3F2410"
            emissiveIntensity={0.4}
          />
        </mesh>
      </Float>

      {/* Cinnamon sticks */}
      <Float speed={1.1} rotationIntensity={1.2} floatIntensity={0.9}>
        <group position={[1.55, 1.05, -0.15]} rotation={[0.4, 0.2, 0.7]}>
          <mesh>
            <cylinderGeometry args={[0.085, 0.1, 0.95, 16]} />
            <meshStandardMaterial color="#7C3F1D" roughness={0.72} />
          </mesh>
          <mesh position={[0.12, 0.12, 0.06]} rotation={[0, 0, 0.45]}>
            <cylinderGeometry args={[0.07, 0.085, 0.8, 16]} />
            <meshStandardMaterial color="#8B4A22" roughness={0.75} />
          </mesh>
        </group>
      </Float>

      {/* Cardamom pods */}
      <Float speed={1.9} rotationIntensity={2} floatIntensity={1.4}>
        <mesh position={[-1.95, -0.5, 0.8]} rotation={[0.4, 0.3, 1.1]} scale={[0.62, 1, 0.62]}>
          <capsuleGeometry args={[0.13, 0.34, 6, 16]} />
          <meshStandardMaterial color="#8FAF6A" roughness={0.55} />
        </mesh>
      </Float>

      {/* Dried red chilli */}
      <Float speed={1.6} rotationIntensity={1.5} floatIntensity={1.2}>
        <group position={[1.9, -0.35, 0.75]} rotation={[0, 0, -0.8]}>
          <mesh rotation={[0, 0, 0.2]}>
            <capsuleGeometry args={[0.085, 0.48, 6, 16]} />
            <meshStandardMaterial
              color={palette.id === 'chilli' ? '#DC2626' : '#A61B1B'}
              roughness={0.38}
              emissive="#450a0a"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.035, 0.05, 0.16, 10]} />
            <meshStandardMaterial color="#4D7C0F" roughness={0.6} />
          </mesh>
        </group>
      </Float>

      {/* Turmeric cubes */}
      <Float speed={2.1} rotationIntensity={2.2} floatIntensity={1.5}>
        <RoundedBox args={[0.26, 0.26, 0.26]} radius={0.05} smoothness={4} position={[0.2, 1.5, 0.85]} rotation={[0.4, 0.7, 0]}>
          <meshStandardMaterial color="#F2B705" roughness={0.42} emissive="#7C4A03" emissiveIntensity={0.25} />
        </RoundedBox>
      </Float>

      {/* Bay leaf */}
      <Float speed={1.3} rotationIntensity={1.4} floatIntensity={1.1}>
        <mesh position={[-0.7, 1.55, -0.95]} rotation={[0.3, 0.6, 0.4]} scale={[0.55, 0.06, 0.2]}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshStandardMaterial color="#4B7A2F" roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      </Float>

      {/* Saffron pearls / spice beads */}
      {[
        [-1.2, -0.05, 1.25, 0.07, '#F4A62A'],
        [1.15, 0.15, 1.15, 0.06, '#F97316'],
        [0.55, -0.35, 1.35, 0.05, '#FACC15'],
        [-0.4, 0.05, -1.25, 0.06, '#FB923C'],
      ].map(([x, y, z, r, color], i) => (
        <Float key={i} speed={1.5 + i * 0.2} rotationIntensity={0.8} floatIntensity={1.8}>
          <mesh position={[x, y, z]}>
            <sphereGeometry args={[r, 20, 20]} />
            <meshStandardMaterial
              color={color}
              metalness={0.65}
              roughness={0.2}
              emissive={palette.glow}
              emissiveIntensity={0.35}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function SpiceSteam({ count = 16 }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const puffs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (Math.random() - 0.5) * 1.5,
        z: (Math.random() - 0.5) * 1.1,
        offset: Math.random() * 2.2,
        speed: 0.22 + Math.random() * 0.3,
        size: 0.05 + Math.random() * 0.075,
        phase: Math.random() * Math.PI * 2,
        drift: 0.06 + Math.random() * 0.1,
        index: i,
      })),
    [count]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    puffs.forEach((puff, i) => {
      const rise = (puff.offset + t * puff.speed) % 2.4;
      const scale = Math.max(0.001, puff.size * (1 - rise / 2.8));
      dummy.position.set(
        puff.x + Math.sin(t * 0.7 + puff.phase) * puff.drift,
        0.45 + rise,
        puff.z + Math.cos(t * 0.55 + puff.phase) * puff.drift
      );
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial color="#FFF7ED" transparent opacity={0.13} depthWrite={false} />
    </instancedMesh>
  );
}

function OrbitingRings({ palette }) {
  const ringA = useRef(null);
  const ringB = useRef(null);

  useFrame((state, delta) => {
    if (ringA.current) ringA.current.rotation.z += delta * 0.18;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.12;
  });

  return (
    <group rotation={[Math.PI / 2.4, 0.2, 0]}>
      <mesh ref={ringA} position={[0, -0.2, 0]}>
        <torusGeometry args={[2.35, 0.012, 12, 160]} />
        <meshBasicMaterial color={palette.glow} transparent opacity={0.5} />
      </mesh>
      <mesh ref={ringB} position={[0, -0.28, 0]} rotation={[0.5, 0, 0.3]}>
        <torusGeometry args={[2.75, 0.008, 12, 160]} />
        <meshBasicMaterial color="#FDBA74" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function SceneContent({ palette, autoRotate, pulse, quality }) {
  const bowlGroup = useRef(null);
  const kick = useRef(0);
  const baseY = useRef(0);

  useEffect(() => {
    kick.current = 1;
  }, [pulse]);

  useFrame((state, delta) => {
    if (!bowlGroup.current) return;
    const t = state.clock.elapsedTime;
    kick.current = THREE.MathUtils.damp(kick.current, 0, 3.4, delta);
    bowlGroup.current.rotation.y += delta * (0.16 + kick.current * 0.9);
    bowlGroup.current.rotation.x = Math.sin(t * 0.45) * 0.045;
    bowlGroup.current.position.y = baseY.current + Math.sin(t * 0.8) * 0.055 + kick.current * 0.06;
    bowlGroup.current.scale.setScalar(1 + kick.current * 0.06);
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#FFE8C7" />
      <pointLight position={[-4, 2, -3]} intensity={12} color={palette.glow} distance={12} decay={2} />
      <pointLight position={[3, -2, 3]} intensity={7} color="#FDBA74" distance={10} decay={2} />

      <group position={[0, 0.05, 0]}>
        <group ref={bowlGroup}>
          <CopperBowl accent={palette.glow} />
          <CurrySurface palette={palette} />
        </group>

        <SpiceSteam count={quality === 'low' ? 8 : 16} />
        <FloatingSpices palette={palette} />
        <OrbitingRings palette={palette} />

        {quality !== 'low' && (
          <Sparkles
            count={quality === 'high' ? 70 : 38}
            scale={[7, 4.5, 7]}
            size={2.4}
            speed={0.35}
            opacity={0.7}
            color={palette.glow}
          />
        )}
      </group>

      <ContactShadows
        position={[0, -1.02, 0]}
        opacity={0.5}
        scale={9}
        blur={2.6}
        far={4}
        resolution={quality === 'high' ? 384 : 192}
        color="#1A0D05"
      />

      <Environment resolution={128} frames={1}>
        <Lightformer form="ring" intensity={3.2} color="#FFD9A0" scale={6} position={[0, 6, -6]} />
        <Lightformer form="rect" intensity={2.2} color="#FF9A4D" scale={[8, 4, 1]} position={[-7, 2, 2]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={1.8} color="#FFE4B5" scale={[8, 4, 1]} position={[7, 1, 2]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="circle" intensity={1.4} color="#FFFFFF" scale={4} position={[0, -6, 2]} rotation={[Math.PI / 2, 0, 0]} />
      </Environment>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate={autoRotate}
        autoRotateSpeed={0.75}
        rotateSpeed={0.65}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.85}
        enableDamping
        dampingFactor={0.08}
      />

      {quality === 'high' && (
        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom intensity={0.62} luminanceThreshold={0.72} luminanceSmoothing={0.22} mipmapBlur />
          <Vignette darkness={0.42} offset={0.28} />
        </EffectComposer>
      )}
    </>
  );
}

export default function SpiceBowlScene({
  palette = SPICE_PALETTES.saffron,
  autoRotate = true,
  pulse = 0,
  quality = 'high',
  className = '',
}) {
  const dpr = useMemo(() => {
    if (quality === 'low') return [0.8, 1];
    if (quality === 'balanced') return [1, 1.4];
    return [1, 1.9];
  }, [quality]);

  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 2.05, 5.5], fov: 38, near: 0.1, far: 40 }}
        gl={{
          antialias: quality !== 'low',
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
        performance={{ min: 0.5 }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          scene.fog = new THREE.FogExp2(0x120a05, 0.028);
        }}
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      >
        <Suspense fallback={null}>
          <SceneContent palette={palette} autoRotate={autoRotate} pulse={pulse} quality={quality} />
        </Suspense>
      </Canvas>
    </div>
  );
}
