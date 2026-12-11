import type { PersonaId } from '../../utils/smogMath';
import { AdultFigure } from './AdultFigure';
import { ChildFigure } from './ChildFigure';
import { SeniorFigure } from './SeniorFigure';
import type { FigureProps } from './types';

export function PersonaFigure({ persona, ...props }: FigureProps & { persona: PersonaId }) {
  switch (persona) {
    case 'child':
      return <ChildFigure {...props} />;
    case 'adult':
      return <AdultFigure {...props} />;
    case 'senior':
      return <SeniorFigure {...props} />;
  }
}
