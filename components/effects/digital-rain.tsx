"use client";

import { useEffect, useRef } from "react";

const KATAKANA =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/\\~`";
const CHARS = KATAKANA + LATIN;

interface Column {
  x: number;
  y: number;
  speed: number;
  length: number;
}

interface Props {
  opacity?: number;
  className?: string;
}

export default function DigitalRain({ opacity = 0.15, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const columnsRef = useRef<Column[]>([]);
  const lastFrameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fontSize = 14;
    let cols = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      cols = Math.floor(canvas.width / fontSize);
      columnsRef.current = Array.from({ length: cols }, (_, i) => ({
        x: i * fontSize,
        y: Math.random() * -canvas.height,
        speed: 0.5 + Math.random() * 1.5,
        length: 5 + Math.floor(Math.random() * 20),
      }));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const FPS = 30;
    const interval = 1000 / FPS;

    const draw = (timestamp: number) => {
      if (timestamp - lastFrameRef.current < interval) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }
      lastFrameRef.current = timestamp;

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      columnsRef.current.forEach((col) => {
        for (let i = 0; i < col.length; i++) {
          const charY = col.y - i * fontSize;
          if (charY < 0 || charY > canvas.height) continue;

          const char = CHARS[Math.floor(Math.random() * CHARS.length)];
          const alpha = 1 - i / col.length;

          if (i === 0) {
            ctx.fillStyle = `rgba(200, 255, 200, ${alpha})`;
          } else if (i < 3) {
            ctx.fillStyle = `rgba(0, 255, 65, ${alpha * 0.9})`;
          } else {
            ctx.fillStyle = `rgba(0, 180, 40, ${alpha * 0.6})`;
          }

          ctx.font = `${fontSize}px monospace`;
          ctx.fillText(char, col.x, charY);
        }

        col.y += col.speed * fontSize * 0.3;
        if (col.y > canvas.height + col.length * fontSize) {
          col.y = -col.length * fontSize;
          col.speed = 0.5 + Math.random() * 1.5;
          col.length = 5 + Math.floor(Math.random() * 20);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animRef.current);
      } else {
        animRef.current = requestAnimationFrame(draw);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full ${className}`}
      style={{ opacity, pointerEvents: "none" }}
    />
  );
}
