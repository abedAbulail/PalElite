const SHAPES = [
  {
    d: "M12 14 L388 8 L394 76 L8 84 Z",
    d2: "M20 20 L378 14 L384 70 L18 78 Z",
    seed: 2,
  },
  {
    d: "M6 22 L396 6 L372 86 L28 74 Z",
    d2: "M14 26 L386 12 L366 80 L34 70 Z",
    seed: 7,
  },
  {
    d: "M36 6 L398 18 L360 88 L4 72 Z",
    d2: "M40 12 L388 22 L358 80 L12 68 Z",
    seed: 13,
  },
  {
    d: "M10 8 L390 14 L396 40 L372 45 L396 52 L384 84 L14 78 L6 52 L28 45 L6 36 Z",
    d2: "M16 14 L382 18 L388 38 L366 44 L388 52 L378 78 L20 74 L12 52 L32 46 L12 38 Z",
    seed: 19,
  },
  {
    d: "M30 6 L368 12 L398 30 L378 86 L16 82 L2 58 Z",
    d2: "M34 12 L362 18 L390 32 L372 80 L22 76 L8 58 Z",
    seed: 23,
  },
  {
    d: "M8 10 L394 18 L380 34 L398 46 L370 58 L388 84 L10 76 L2 50 L22 42 L4 26 Z",
    d2: "M14 16 L386 22 L374 36 L390 46 L366 58 L380 78 L16 72 L8 52 L26 44 L10 28 Z",
    seed: 29,
  },
  {
    d: "M4 18 L366 4 L398 22 L386 70 L24 90 L6 56 Z",
    d2: "M12 22 L360 10 L390 26 L380 66 L30 84 L14 54 Z",
    seed: 31,
  },
] as const;

export function ChalkFrame({ variant }: { variant: number }) {
  const shape = SHAPES[variant % SHAPES.length];
  const filterId = `chalk-stroke-${variant}`;

  return (
    <svg className="chalk-frame" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden>
      <defs>
        <filter id={filterId} x="-12%" y="-30%" width="124%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={0.72 + (variant % 5) * 0.06}
            numOctaves="3"
            seed={shape.seed}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={2.4 + (variant % 4)} />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <path d={shape.d} />
        <path className="chalk-scribble" d={shape.d2} />
      </g>
    </svg>
  );
}
