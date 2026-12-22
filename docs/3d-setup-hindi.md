# Zaayka 3D Setup (हिंदी गाइड)

Ye website ab **animated 3D + motion** ke saath chalne ke liye puri tarah setup hai.

## Kya install hua

| Package | Kaam |
| --- | --- |
| `three` | 3D engine (scene, lighting, materials) |
| `@react-three/fiber` | React ke andar three.js (JSX 3D components) |
| `@react-three/drei` | Ready helpers: OrbitControls, Float, Environment, Sparkles, ContactShadows, MeshDistortMaterial |
| `@react-three/postprocessing` + `postprocessing` | Bloom, Vignette (cinematic render) |
| `gsap` (+ ScrollTrigger) | Scroll par smooth reveal animations |
| `lenis` | Buttery smooth page scrolling |
| `framer-motion` | Card tilt, page/section entrance animations |
| `@react-three/rapier` | Physics engine (gaming-style collisions/gravity ke liye ready) |
| `vite-plugin-glsl` | Custom `.glsl` / `.vert` / `.frag` shader files support |
| `sharp` | Image compression (pehle se tha) |
| `@capacitor/core` + `@capacitor/android` | Android app shell (APK/AAB) |
| `@capacitor/app`, `status-bar`, `splash-screen`, `haptics`, `share` | Native back button, status bar, splash, vibration, share sheet |

## Naye files

- `src/three/SpiceBowlScene.jsx` — live 3D copper handi scene (100% offline, koi HDR/model download nahi)
- `src/components/ThreeDShowcase.jsx` — home page ka 3D section, spice mood switcher, 3D ON/OFF toggle
- `src/components/Tilt3D.jsx` — pointer se 3D tilt wale cards
- `src/hooks/useSmoothScroll.js` — Lenis smooth scrolling
- `src/hooks/useScrollReveal.js` — GSAP ScrollTrigger reveals (`data-reveal` attribute)
- `src/data/spicePalettes.js` — 4 spice colour palettes
- `src/utils/webglSupport.js` — WebGL / device tier detection (low-end phones par fallback)
- `public/draco/` — local Draco decoder (compressed `.glb` models future me load karne ke liye)
- `src/lib/native.js` — Android shell: back button, status bar, splash, haptics, share, deep links

## Commands

```bash
pnpm install          # dependencies install
pnpm check:3d         # 3D toolchain verify
pnpm dev              # local dev server (http://localhost:5173)
pnpm build            # production build + SEO prerender
pnpm render           # build + production preview (http://localhost:4173)
pnpm preview          # production build preview

pnpm android:debug    # debug APK (phone testing)
pnpm android:release  # signed release APK + Play Store AAB
pnpm cap:sync         # web build + Android assets sync
```

Android/Play Store ki puri guide: `docs/android-play-store-hindi.md`

## Naya 3D model add karna ho to

1. `.glb` file `public/models/` me rakho.
2. Component me:

```jsx
import { useGLTF } from '@react-three/drei';

function MyModel() {
  const { scene } = useGLTF('/models/my-model.glb');
  return <primitive object={scene} />;
}
```

Draco compressed model ho to decoder pehle se `/draco/` par set hai.

## Custom shader

```jsx
import fragmentShader from './shaders/curry.frag';
import vertexShader from './shaders/curry.vert';
```

## Performance / accessibility

- 3D scene sirf viewport ke paas aane par load hota hai (lazy chunk).
- `prefers-reduced-motion` users ko static CSS preview milta hai.
- WebGL na ho ya user 3D OFF kare to lightweight CSS bowl fallback chalega.
- `navigator.deviceMemory` / `hardwareConcurrency` ke hisaab se DPR aur effects apne aap adjust hote hain.
- Canvas par vertical scroll allowed hai (`touch-action: pan-y`), isliye mobile par page scroll block nahi hota.

## Gaming-style physics (optional, already installed)

`@react-three/rapier` install hai. Kisi bhi scene me gravity/collision add karne ke liye:

```jsx
import { Physics, RigidBody } from '@react-three/rapier';

<Physics gravity={[0, -9.8, 0]}>
  <RigidBody colliders="ball">
    <mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#E25822" />
    </mesh>
  </RigidBody>
</Physics>
```

Isse bouncing spices, falling ingredients, ya chhoti 3D game mini-scene bana sakte ho.
`vendor-three` chunk lazy hai, isliye physics add karne se initial page slow nahi hoga.
