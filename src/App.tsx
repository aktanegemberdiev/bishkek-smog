import { useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShareBlock } from './components/ShareBlock';
import { Simulator } from './components/Simulator';
import { SurvivalGuide } from './components/SurvivalGuide';
import { TrapsCarousel } from './components/TrapsCarousel';
import { useLanguage } from './i18n/LanguageContext';
import { FALLBACK_READING, fetchBishkekAir, type AirReading } from './services/airQualityApi';
import { useSimState } from './state';
import { PRESETS, overallSeverity, presetLoad } from './utils/smogMath';

const REFRESH_MS = 10 * 60 * 1000;

export default function App() {
  const { lang } = useLanguage();
  const [air, setAir] = useState<AirReading | null>(null);
  const sim = useSimState();

  useEffect(() => {
    let alive = true;
    const load = () => fetchBishkekAir().then((r) => alive && setAir(r));
    void load();
    const id = window.setInterval(load, REFRESH_MS);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  const reading = air ?? FALLBACK_READING;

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
        <Hero pm25={reading.pm25} usingFallback={air?.source === 'fallback'} loading={air === null} />
        <Simulator sim={sim.state} onPersona={sim.setPersona} onPreset={sim.setPreset} />
        <ShareBlock stats={shareStats} />
        <TrapsCarousel />
        <SurvivalGuide />
      </main>
      <Footer />
    </div>
  );
}
