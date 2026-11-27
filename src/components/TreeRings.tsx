import { useMemo } from "react";

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A cross-section of a felled trunk: irregular, slightly eccentric growth
 * rings with a single radial check. Pure line-work, drawn in currentColor.
 */
export function TreeRings({
  className,
  rings = 30,
  seed = 11,
}: {
  className?: string;
  rings?: number;
  seed?: number;
}) {
  const { paths, crack } = useMemo(() => {
    const rnd = mulberry32(seed);
    const harmonics = [2, 3, 5, 8].map((k) => ({
      k,
      amp: 0.01 + rnd() * 0.022,
      phase: rnd() * Math.PI * 2,
      drift: (rnd() - 0.5) * 0.22,
    }));

    let r = 6;
    const out: string[] = [];
    for (let i = 0; i < rings; i++) {
      r += 8 + rnd() * 7;
      const N = 180;
      const cx = 400 + i * 0.45;
      const cy = 400 - i * 0.25;
      const pts: string[] = [];
      for (let j = 0; j < N; j++) {
        const a = (j / N) * Math.PI * 2;
        let n = 0;
        for (const h of harmonics) n += h.amp * Math.sin(h.k * a + h.phase + h.drift * i);
        const rr = r * (1 + n);
        pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`);
      }
      out.push(`M${pts.join("L")}Z`);
    }

    // one radial drying check
    const ang = 0.35 + rnd() * 0.4;
    const pts: string[] = [];
    for (let s = 0; s <= 24; s++) {
      const d = 18 + (s / 24) * (r - 22);
      const wob = (rnd() - 0.5) * 4;
      const a = ang + wob / d;
      pts.push(`${(400 + Math.cos(a) * d).toFixed(1)} ${(400 + Math.sin(a) * d).toFixed(1)}`);
    }
    return { paths: out, crack: `M${pts.join("L")}` };
  }, [rings, seed]);

  return (
    <svg
      viewBox="0 0 800 800"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className ?? ""}`}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" />
      ))}
      <path d={crack} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
