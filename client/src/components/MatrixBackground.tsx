import { useEffect, useRef } from 'react';

const KATAKANA = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const LATIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const CHARS = KATAKANA + LATIN + NUMBERS;

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
  chars: string[];
}

export default function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let drops: Drop[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / 20);
      drops = Array.from({ length: cols }, (_, i) => ({
        x: i * 20,
        y: Math.random() * canvas.height,
        speed: 0.3 + Math.random() * 0.5,
        length: 5 + Math.floor(Math.random() * 15),
        chars: Array.from({ length: 20 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]),
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drops.forEach(drop => {
        for (let i = 0; i < drop.length; i++) {
          const charIndex = Math.floor(Math.random() * drop.chars.length);
          const char = drop.chars[charIndex];
          const charY = drop.y - i * 18;
          if (charY < -20 || charY > canvas.height + 20) continue;

          const alpha = i === 0 ? 0.06 : 0.02 - (i / drop.length) * 0.015;
          ctx.fillStyle = `rgba(0, 230, 118, ${Math.max(0, alpha)})`;
          ctx.font = '13px "JetBrains Mono", monospace';
          ctx.fillText(char, drop.x, charY);
        }
        drop.y += drop.speed;
        if (drop.y - drop.length * 18 > canvas.height) {
          drop.y = -20;
          drop.chars = Array.from({ length: 20 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]);
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9998, opacity: 0.35 }}
    />
  );
}
