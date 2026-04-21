"use client";

import { useEffect, useRef, useState } from "react";

const GLITCH_CHARS = "!<>-_\\/[]{}—=+*^?#█▓▒░│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌";

interface Props {
  text: string;
  className?: string;
  intensity?: number;
}

export default function GlitchText({ text, className = "", intensity = 0.3 }: Props) {
  const [displayed, setDisplayed] = useState(text);
  const iterRef = useRef(0);
  const rafRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const scramble = () => {
      if (iterRef.current >= text.length) {
        setDisplayed(text);
        rafRef.current = setTimeout(scramble, 4000 + Math.random() * 3000);
        return;
      }

      setDisplayed(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < iterRef.current) return char;
            return Math.random() < intensity
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : char;
          })
          .join("")
      );

      iterRef.current += 0.5;
      rafRef.current = setTimeout(scramble, 35);
    };

    const startDelay = setTimeout(() => {
      iterRef.current = 0;
      scramble();
    }, 1000 + Math.random() * 2000);

    return () => {
      clearTimeout(startDelay);
      if (rafRef.current) clearTimeout(rafRef.current);
    };
  }, [text, intensity]);

  return (
    <span className={className} aria-label={text}>
      {displayed}
    </span>
  );
}
