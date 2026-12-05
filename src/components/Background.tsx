"use client";
import { useEffect } from "react";
import { motion, MotionValue, useMotionValue, useSpring, useTransform } from "framer-motion";

const W = 3000;
const H = 2000;

// Seeded RNG so server and client generate the same stars
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function stars(count: number, seed: number, alpha: number) {
  const r = rng(seed);
  return Array.from(
    { length: count },
    () => `${Math.floor(r() * W)}px ${Math.floor(r() * H)}px rgba(255,255,255,${alpha})`
  ).join(",");
}

// far -> near: smaller, dimmer, slower, less mouse movement
const LAYERS = [
  { count: 160, size: 1, alpha: 0.22, duration: 260, depth: 6, seed: 11 },
  { count: 80, size: 1.5, alpha: 0.32, duration: 180, depth: 14, seed: 23 },
  { count: 35, size: 2, alpha: 0.42, duration: 120, depth: 26, seed: 37 },
].map((l) => ({ ...l, shadow: stars(l.count, l.seed, l.alpha) }));

function Layer({
  layer,
  mx,
  my,
}: {
  layer: (typeof LAYERS)[number];
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const x = useTransform(mx, (v) => v * layer.depth);
  const y = useTransform(my, (v) => v * layer.depth);
  const base = {
    width: layer.size,
    height: layer.size,
    boxShadow: layer.shadow,
    animationDuration: `${layer.duration}s`,
  };
  return (
    <motion.div style={{ x, y }} className="absolute inset-0">
      <div className="star-layer" style={base} />
      <div className="star-layer" style={{ ...base, top: H }} />
    </motion.div>
  );
}

export function Background() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 30, damping: 20 });
  const my = useSpring(rawY, { stiffness: 30, damping: 20 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      rawX.set(-(e.clientX / window.innerWidth - 0.5));
      rawY.set(-(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [rawX, rawY]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040405]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.045), transparent 70%)",
        }}
      />
      {LAYERS.map((l) => (
        <Layer key={l.seed} layer={l} mx={mx} my={my} />
      ))}
    </div>
  );
}
