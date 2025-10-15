"use client";

import { useState } from "react";
import { Cog } from "lucide-react";
import { formatNumber } from "@/lib/utils";

interface ClickerProps {
  onGearClick: () => number;
}

interface Floater {
  id: number;
  value: string;
  x: number;
  y: number;
}

export default function Clicker({ onGearClick }: ClickerProps) {
  const [floaters, setFloaters] = useState<Floater[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const value = onGearClick();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newFloater: Floater = {
      id: Date.now() + Math.random(),
      value: `+${formatNumber(value)}`,
      x,
      y,
    };

    setFloaters((current) => [...current, newFloater]);
    setTimeout(() => {
      setFloaters((current) => current.filter((f) => f.id !== newFloater.id));
    }, 2000);
  };

  return (
    <div className="relative w-full max-w-sm aspect-square flex items-center justify-center">
      <button
        onClick={handleClick}
        className="w-full h-full rounded-full bg-card border-8 border-primary/20 shadow-2xl group transition-transform duration-150 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary/50"
        aria-label="Generate gears"
      >
        <Cog className="w-3/4 h-3/4 mx-auto text-primary/80 group-hover:text-primary transition-colors duration-300 group-hover:scale-105 group-active:scale-100 group-hover:animate-spin-slow" />
      </button>
      {floaters.map((floater) => (
        <div
          key={floater.id}
          className="floater-animation pointer-events-none absolute font-bold text-2xl text-primary font-mono"
          style={{ left: floater.x, top: floater.y }}
        >
          {floater.value}
        </div>
      ))}
    </div>
  );
}
