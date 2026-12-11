import { useEffect, useMemo, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShareBlock } from './components/ShareBlock';
import { Simulator } from './components/Simulator';
import { SurvivalGuide } from './components/SurvivalGuide';
import { TrapsCarousel } from './components/TrapsCarousel';
import { useLanguage } from './i18n/LanguageContext';
import { useSimState } from './state';
import { PRESETS, bishkekHour, overallSeverity, presetLoad, typicalPm25 } from './utils/smogMath';

const TICK_MS = 60 * 1000;

export default function App() {
  const { lang } = useLanguage();
  const [hour, setHour] = useState(() => bishkekHour(new Date()));
  const sim = useSimState();

  // The indicator only changes on the hour; check once a minute so an open tab stays current.
  useEffect(() => {
    const id = window.setInterval(() => setHour(bishkekHour(new Date())), TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const { persona, preset } = sim.state;
  const active = PRESETS[persona][preset];
  const shareStats = useMemo(
    () => ({ persona, preset, packs: presetLoad(active).packs, severity: overallSeverity(active.severity) }),
    [persona, preset, active],
  );

  return (
    <div className="min-h-screen bg-canvas" lang={lang}>
      <Header />
      <main className="mx-auto max-w-5xl space-y-10 px-4 pb-10 pt-6 sm:px-6 md:space-y-16 md:pt-10 lg:px-8">
        <Hero pm25={typicalPm25(hour)} />
        <Simulator sim={sim.state} onPersona={sim.setPersona} onPreset={sim.setPreset} />
        <ShareBlock stats={shareStats} />
        <TrapsCarousel />
        <SurvivalGuide />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
