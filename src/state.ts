import { useState } from 'react';
import {
  PERSONA_RANGES,
  computeSeason,
  type ActivityId,
  type DistrictId,
  type PersonaId,
  type SeasonResult,
} from './utils/smogMath';

export interface SimState {
  persona: PersonaId;
  age: Record<PersonaId, number>;
  winters: Record<PersonaId, number>;
  activity: ActivityId;
}

export function useSimState() {
  const [state, setState] = useState<SimState>({
    persona: 'child',
    age: { child: 6, adult: PERSONA_RANGES.adult.ageMin, senior: 70 },
    winters: { child: 5, adult: 5, senior: 5 },
    activity: 'walking',
  });

  return {
    state,
    setPersona: (persona: PersonaId) => setState((s) => ({ ...s, persona })),
    setAge: (age: number) => setState((s) => ({ ...s, age: { ...s.age, [s.persona]: age } })),
    setWinters: (winters: number) => setState((s) => ({ ...s, winters: { ...s.winters, [s.persona]: winters } })),
    setActivity: (activity: ActivityId) => setState((s) => ({ ...s, activity })),
  };
}

export function seasonFor(state: SimState, district: DistrictId): SeasonResult {
  return computeSeason(
    { persona: state.persona, age: state.age[state.persona], winters: state.winters[state.persona], activity: state.activity },
    district,
  );
}
