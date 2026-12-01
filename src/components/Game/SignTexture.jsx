import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

function paintSignCanvas(canvas, title, subtitle, accent) {
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#faf8f5';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

  ctx.fillStyle = accent;
  ctx.fillRect(18, 18, 18, canvas.height - 36);

  ctx.fillStyle = '#18181b';
  ctx.font = '800 40px Syne, Plus Jakarta Sans, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 56, 78, canvas.width - 84);

  if (subtitle) {
    ctx.fillStyle = accent;
    ctx.font = '600 25px "Fira Code", Consolas, monospace';
    ctx.fillText(subtitle, 56, 138, canvas.width - 84);
  }
}

export function LandmarkSignBoard({
  title,
  subtitle,
  accent = '#c2410c',
  position = [0, 3.8, 0],
  rotation = [0, 0, 0],
  width = 4.6,
  height = 1.5,
}) {
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 208;
    paintSignCanvas(c, title, subtitle, accent);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, [title, subtitle, accent]);

  useEffect(() => {
    let active = true;
    document.fonts?.ready?.then(() => {
      if (!active) return;
      paintSignCanvas(canvas, title, subtitle, accent);
      texture.needsUpdate = true;
    });
    return () => {
      active = false;
      texture.dispose();
    };
  }, [canvas, texture, title, subtitle, accent]);

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[width + 0.16, height + 0.16, 0.14]} />
        <meshStandardMaterial color="#27272a" metalness={0.25} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh position={[0, 0, -0.08]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
}
