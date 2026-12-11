import { useState } from 'react';
import type { PersonaId } from './utils/smogMath';

export interface SimState {
  persona: PersonaId;
  /** Index (0–2) of the preset pill inside the active persona tab. */
  preset: number;
}

/** The whole simulator is two taps: who (persona) and which situation (preset). */
export function useSimState() {
  const [state, setState] = useState<SimState>({ persona: 'child', preset: 0 });
  return {
    state,
    setPersona: (persona: PersonaId) => setState({ persona, preset: 0 }),
    setPreset: (preset: number) => setState((s) => ({ ...s, preset })),
  };
}
