import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import * as THREE from 'three';

const BRAND = {
  navy: '#1b3350',
  blue: '#337ac0',
  blueLight: '#6fa8dc',
  green: '#7ab648',
  orange: '#ee8a24',
  white: '#ffffff',
};

/** Desenha a face do cubo da marca (o "S" com ponto e três barras) num canvas. */
function useBrandFaceTexture() {
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    let alive = true;
    document.fonts.load('800 400px "Outfit Variable"').finally(() => alive && setFontReady(true));
    return () => {
      alive = false;
    };
  }, []);

  return useMemo(() => {
    const w = 1024;
    const h = 680;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = BRAND.white;
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 36);
    ctx.fill();

    // "S"
    ctx.fillStyle = BRAND.navy;
    ctx.font = `800 470px ${fontReady ? '"Outfit Variable"' : 'system-ui'}, sans-serif`;
    ctx.textBaseline = 'alphabetic';
    ctx.save();
    ctx.translate(250, 470);
    ctx.transform(1, 0, -0.12, 1, 0, 0);
    ctx.fillText('S', 0, 0);
    ctx.restore();

    // ponto
    ctx.fillStyle = BRAND.blue;
    ctx.beginPath();
    ctx.ellipse(700, 170, 70, 62, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // barras
    const bars = [
      { x: 170, color: BRAND.blue },
      { x: 420, color: BRAND.green },
      { x: 670, color: BRAND.orange },
    ];
    for (const b of bars) {
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.roundRect(b.x, 540, 190, 56, 28);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [fontReady]);
}

function BrandCube() {
  const group = useRef<THREE.Group>(null);
  const face = useBrandFaceTexture();
  const { pointer } = useThree();

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = -0.5 + pointer.x * 0.35 + Math.sin(t * 0.4) * 0.06;
    const targetX = 0.12 - pointer.y * 0.2;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, dt);
  });

  return (
    <group ref={group}>
      <RoundedBox args={[2.6, 1.72, 0.5]} radius={0.09} smoothness={6} castShadow>
        <meshStandardMaterial color={BRAND.blue} roughness={0.35} metalness={0.1} />
      </RoundedBox>
      <mesh position={[0, 0, 0.252]}>
        <planeGeometry args={[2.46, 1.6]} />
        <meshStandardMaterial
          map={face}
          emissive="#ffffff"
          emissiveMap={face}
          emissiveIntensity={0.45}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

const TOKEN_COLORS = [BRAND.blue, BRAND.green, BRAND.orange, BRAND.white, BRAND.blueLight];

/** "Senhas" que percorrem uma fila curva até o cubo — metáfora da gestão de filas. */
function QueueTokens({ count = 14 }: { count?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6, -2.4, -2),
        new THREE.Vector3(-3.6, -1.2, 0.6),
        new THREE.Vector3(-1.8, -1.9, 1.4),
        new THREE.Vector3(0.2, -1.4, 1.2),
        new THREE.Vector3(1.9, -0.2, 0.4),
        new THREE.Vector3(3.4, 1.6, -1.2),
        new THREE.Vector3(5.4, 2.6, -3),
      ]),
    [],
  );
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.035;
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const u = (t + i / count) % 1;
      curve.getPointAt(u, mesh.position);
      curve.getTangentAt(u, tmp);
      mesh.rotation.z = Math.atan2(tmp.y, tmp.x);
      // aparece e some nas pontas da fila
      const s = Math.sin(u * Math.PI);
      mesh.scale.setScalar(0.25 + s * 0.75);
    });
  });

  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} ref={(m) => void (refs.current[i] = m)}>
          <capsuleGeometry args={[0.07, 0.26, 6, 12]} />
          <meshStandardMaterial
            color={TOKEN_COLORS[i % TOKEN_COLORS.length]}
            roughness={0.3}
            emissive={TOKEN_COLORS[i % TOKEN_COLORS.length]}
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

function Rig() {
  useFrame(({ camera, pointer }, dt) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.4, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.25, 2, dt);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

type Props = {
  /** 'always' anima; 'demand' renderiza um quadro estático (movimento reduzido); 'never' pausa (fora da tela). */
  frameloop: 'always' | 'demand' | 'never';
  compact: boolean;
};

export default function HeroScene({ frameloop, compact }: Props): ReactElement {
  return (
    <Canvas
      className="hero-scene__canvas"
      dpr={[1, compact ? 1.5 : 2]}
      frameloop={frameloop}
      camera={{ position: [0, 0, 7], fov: compact ? 52 : 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <directionalLight position={[-6, -2, 2]} intensity={0.6} color={BRAND.blueLight} />
      <pointLight position={[-2, -2, 3]} intensity={8} color={BRAND.orange} distance={8} />

      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
        <BrandCube />
      </Float>
      <QueueTokens count={compact ? 9 : 14} />
      <Sparkles
        count={compact ? 30 : 70}
        scale={[12, 7, 6]}
        size={2.2}
        speed={0.25}
        opacity={0.5}
        color={BRAND.blueLight}
      />
      <Rig />
    </Canvas>
  );
}
