import { useEffect, useRef } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789AWT✧';

/** Cascading Matrix code on a canvas; throttled, paused while hidden, one still frame for reduced motion. */
export default function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const size = 16;
    let drops: number[] = [];
    let frame = 0;
    let last = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -40);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
    const draw = () => {
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = 'rgba(0,0,0,0.12)';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = 'source-over';
      context.font = `${size}px monospace`;
      drops.forEach((row, column) => {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        context.fillStyle = Math.random() > 0.94 ? 'hsl(150 100% 88%)' : 'hsl(150 95% 48%)';
        context.fillText(glyph, column * size, row * size);
        drops[column] = row * size > canvas.height && Math.random() > 0.975 ? 0 : row + 1;
      });
    };
    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (document.hidden || time - last < 60) return;
      last = time;
      draw();
    };
    resize();
    if (still) { for (let i = 0; i < 60; i++) draw(); }
    else frame = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="awt-gate-rain" />;
}
