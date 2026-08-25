import { useEffect, useRef } from 'react';
import './ParticleSphere.css';

const PARTICLE_COUNT = 5200;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const palette = {
  top: [104, 199, 255],
  middle: [91, 109, 255],
  highlight: [190, 128, 255],
  bottom: [121, 57, 255],
};

const mix = (a, b, t) => a + (b - a) * t;

const colorForPoint = (point, glow) => {
  const vertical = (point.y + 1) / 2;
  const warm = Math.max(0, 1 - vertical * 2.1);
  const spark = point.spark * glow;
  const baseA = warm > 0 ? palette.bottom : palette.middle;
  const baseB = vertical > 0.72 ? palette.top : palette.middle;
  const t = vertical > 0.72 ? (vertical - 0.72) / 0.28 : Math.min(vertical * 1.45, 1);

  const r = mix(mix(baseA[0], baseB[0], t), palette.highlight[0], spark);
  const g = mix(mix(baseA[1], baseB[1], t), palette.highlight[1], spark);
  const b = mix(mix(baseA[2], baseB[2], t), palette.highlight[2], spark);

  return `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}`;
};

const buildParticles = () =>
  Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const y = 1 - (index / (PARTICLE_COUNT - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = index * GOLDEN_ANGLE;

    return {
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      spark: ((index * 47) % 101) / 100,
      size: 0.7 + ((index * 29) % 100) / 170,
    };
  });

const ParticleSphere = ({ className = '' }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef(buildParticles());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext('2d');
    let frameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
    };

    const draw = (time) => {
      const particles = particlesRef.current;
      const angle = time * 0.00012;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const sphereRadius = Math.min(width, height) * 0.48;
      const centerX = width * 0.5;
      const centerY = height * 0.52;

      context.clearRect(0, 0, width, height);
      context.fillStyle = '#000000';
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      for (const point of particles) {
        const x = point.x * cos + point.z * sin;
        const z = point.z * cos - point.x * sin;
        const perspective = 1.12 / (1.95 - z);
        const projectedX = centerX + x * sphereRadius * perspective;
        const projectedY = centerY + point.y * sphereRadius * perspective;
        const edge = Math.min(1, Math.abs(x) * 1.85 + Math.max(0, -point.y - 0.72) * 0.65);
        const front = Math.max(0.18, (z + 1) * 0.46);
        const glow = point.spark > 0.86 ? 0.55 : 0;
        const alpha = Math.min(0.95, 0.14 + edge * 0.48 + front * 0.28 + glow * 0.2);
        const color = colorForPoint(point, glow);
        const size = point.size * dpr * (0.85 + edge * 0.9) * perspective;

        context.beginPath();
        context.fillStyle = `rgba(${color}, ${alpha})`;
        context.arc(projectedX, projectedY, size, 0, Math.PI * 2);
        context.fill();
      }

      context.globalCompositeOperation = 'source-over';
      frameId = window.requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={`particle-sphere ${className}`} aria-hidden="true" />;
};

export default ParticleSphere;
