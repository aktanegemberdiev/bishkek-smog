import { useMemo } from 'react';
import { lerpColor } from '../utils/smogMath';

interface Props {
  /** 0 = pristine white … 1 = black soot. */
  soot: number;
}

const N = 36; // pleats
const CX = 100;
const CY = 100;
const R_IN = 27;
const R_OUT = 86;

const stops = (t: number, a: string, b: string, c: string) =>
  t < 0.5 ? lerpColor(a, b, t / 0.5) : lerpColor(b, c, (t - 0.5) / 0.5);

const polar = (r: number, a: number) => `${(CX + r * Math.cos(a)).toFixed(2)},${(CY + r * Math.sin(a)).toFixed(2)}`;

/** Deterministic pseudo-random so specks never "shuffle" between renders. */
function specks(count: number) {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, () => {
    const a = rnd() * Math.PI * 2;
    const r = R_IN + 4 + Math.sqrt(rnd()) * (R_OUT - R_IN - 8);
    return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), size: 0.7 + rnd() * 2.1, at: rnd() };
  });
}

/** Round white pleated HEPA filter; soot overlay darkens it as `soot` rises. */
export function HepaFilter({ soot }: Props) {
  const pleats = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const a0 = (i / N) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2;
        return {
          d: `M${polar(R_IN, a0)} L${polar(R_OUT, a0)} A${R_OUT},${R_OUT} 0 0 1 ${polar(R_OUT, a1)} L${polar(R_IN, a1)} A${R_IN},${R_IN} 0 0 0 ${polar(R_IN, a0)} Z`,
          light: i % 2 === 0,
        };
      }),
    [],
  );
  const dots = useMemo(() => specks(70), []);

  const light = stops(soot, '#FAFAF9', '#CFC9AB', '#2B2724');
  const dark = stops(soot, '#E4E2DF', '#B0A785', '#171412');
  const ridge = stops(soot, '#D1D5DB', '#8F8869', '#050505');
  const frame = stops(soot, '#F3F4F6', '#CBD0D6', '#6B7280');
  const hub = stops(soot, '#F9FAFB', '#E5E7EB', '#9CA3AF');

  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-hidden>
      <defs>
        <radialGradient id="hepa-rim" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
        </radialGradient>
      </defs>

      {/* outer frame */}
      <circle cx={CX} cy={CY} r="96" fill={frame} style={{ transition: 'fill 200ms' }} />
      <circle cx={CX} cy={CY} r="96" fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r="90" fill="#0E1013" fillOpacity="0.14" />

      {/* pleats */}
      <g strokeLinejoin="round" strokeWidth="0.8">
        {pleats.map((p, i) => (
          <path key={i} d={p.d} fill={p.light ? light : dark} stroke={ridge} style={{ transition: 'fill 200ms, stroke 200ms' }} />
        ))}
      </g>

      {/* soot: dark rim where air hits the media, then specks that appear progressively */}
      <circle cx={CX} cy={CY} r={R_OUT} fill="url(#hepa-rim)" opacity={Math.min(1, soot * 1.4)} />
      <g fill="#0B0A09">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.size} opacity={Math.max(0, Math.min(0.85, (soot - d.at * 0.8) * 2.4))} />
        ))}
      </g>

      {/* hub */}
      <circle cx={CX} cy={CY} r={R_IN} fill={hub} stroke="#000" strokeOpacity="0.14" strokeWidth="1.2" style={{ transition: 'fill 200ms' }} />
      <circle cx={CX} cy={CY} r={R_IN - 7} fill="none" stroke="#000" strokeOpacity="0.1" strokeWidth="1" />
      <text x={CX} y={CY + 3.2} textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing="0.8" fill="#4B5563" fontFamily="Inter, system-ui, sans-serif">
        HEPA
      </text>
    </svg>
  );
}
