"use client";

import { useEffect, useRef, useState } from "react";

interface Line {
  text: string;
  delay?: number;
  color?: string;
}

interface Props {
  lines: Line[];
  className?: string;
  loop?: boolean;
  typingSpeed?: number;
}

export default function TerminalText({
  lines,
  className = "",
  loop = false,
  typingSpeed = 40,
}: Props) {
  const [visibleLines, setVisibleLines] = useState<{ text: string; color?: string }[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [typing, setTyping] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentLine >= lines.length) {
      if (loop) {
        const timer = setTimeout(() => {
          setVisibleLines([]);
          setCurrentLine(0);
          setCurrentChar(0);
          setTyping(true);
        }, 2000);
        return () => clearTimeout(timer);
      }
      return;
    }

    const line = lines[currentLine];

    if (!typing) {
      const delay = line.delay ?? 200;
      const timer = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
        setTyping(true);
      }, delay);
      return () => clearTimeout(timer);
    }

    if (currentChar >= line.text.length) {
      setVisibleLines((prev) => [...prev, { text: line.text, color: line.color }]);
      setTyping(false);
      return;
    }

    const speed = typingSpeed + Math.random() * 20 - 10;
    const timer = setTimeout(() => {
      setCurrentChar((c) => c + 1);
    }, speed);

    // Scroll to bottom
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }

    return () => clearTimeout(timer);
  }, [currentLine, currentChar, typing, lines, loop, typingSpeed]);

  const partialText =
    currentLine < lines.length && typing
      ? lines[currentLine].text.slice(0, currentChar)
      : "";

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {visibleLines.map((line, i) => (
        <div key={i} style={{ color: line.color ?? "#00CC33" }} className="leading-6 text-sm font-mono">
          {line.text}
        </div>
      ))}
      {currentLine < lines.length && (
        <div
          style={{ color: lines[currentLine].color ?? "#00CC33" }}
          className="leading-6 text-sm font-mono"
        >
          {partialText}
          <span className="blink">█</span>
        </div>
      )}
    </div>
  );
}
