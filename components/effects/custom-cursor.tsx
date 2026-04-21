"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const posRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouchDevice = window.matchMedia("(hover: none)").matches;
    if (isTouchDevice) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
      }
    };

    const onEnter = () => setIsHovering(true);
    const onLeave = () => setIsHovering(false);

    const interactables = "button, a, input, textarea, select, [data-cursor]";

    const attachListeners = () => {
      document.querySelectorAll<HTMLElement>(interactables).forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    const animate = () => {
      const ring = ringPosRef.current;
      const pos = posRef.current;
      ring.x += (pos.x - ring.x) * 0.12;
      ring.y += (pos.y - ring.y) * 0.12;
      if (ringRef.current) {
        const size = isHovering ? 40 : 24;
        const offset = size / 2;
        ringRef.current.style.transform = `translate(${ring.x - offset}px, ${ring.y - offset}px)`;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMove);
    attachListeners();
    rafRef.current = requestAnimationFrame(animate);

    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isVisible && typeof window !== "undefined") return null;

  return (
    <>
      {/* Main dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000] mix-blend-screen"
        style={{
          background: "#00FF41",
          boxShadow: "0 0 6px #00FF41, 0 0 12px #00FF41",
          willChange: "transform",
        }}
      />
      {/* Lagging ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-screen border"
        style={{
          borderColor: isHovering ? "rgba(0,255,65,0.8)" : "rgba(0,255,65,0.5)",
          background: isHovering ? "rgba(0,255,65,0.08)" : "transparent",
          boxShadow: isHovering
            ? "0 0 15px rgba(0,255,65,0.4)"
            : "0 0 8px rgba(0,255,65,0.2)",
          willChange: "transform, width, height",
          transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s",
        }}
      />
    </>
  );
}
