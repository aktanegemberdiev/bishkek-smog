import type { CSSProperties } from 'react';

interface Props {
  label: string;
  valueText: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
  color?: string;
  hint?: string;
}

/** Labelled slider; value text uses tabular numerals so digits never jitter while dragging. */
export function RangeField({ label, valueText, min, max, step = 1, value, onChange, color, hint }: Props) {
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  const style = { '--p': `${pct}%`, ...(color ? { '--c': color } : {}) } as CSSProperties;
  return (
    <label className="block">
      {(label || valueText) && (
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-[14px] font-medium leading-snug text-ash">{label}</span>
          <span className="tnum shrink-0 text-[15px] font-semibold leading-snug text-snow">{valueText}</span>
        </span>
      )}
      <input
        type="range"
        className="smog-range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={style}
        aria-label={hint ?? label}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
