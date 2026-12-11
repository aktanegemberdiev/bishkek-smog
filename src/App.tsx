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
import { seasonFor, useSimState } from './state';
import {
  PEAK_PM25,
  TYPICAL_EVENING_PM25,
  applyDistrict,
  organSeverity,
  scenarioPm25,
  type DistrictId,
  type ModeId,
} from './utils/smogMath';

const REFRESH_MS = 10 * 60 * 1000;

export default function App() {
  const { lang } = useLanguage();
  const [district, setDistrict] = useState<DistrictId>('center');
  const [mode, setMode] = useState<ModeId>('live');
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
  const pm25 = applyDistrict(scenarioPm25(mode, reading.pm25), district);
  const modeValues = useMemo(
    () => ({
      live: Math.round(applyDistrict(reading.pm25, district)),
      typical: Math.round(applyDistrict(TYPICAL_EVENING_PM25, district)),
      peak: Math.round(applyDistrict(PEAK_PM25, district)),
    }),
    [reading.pm25, district],
  );

  const season = seasonFor(sim.state, district);
  const shareSeverity = useMemo(() => {
    const s = organSeverity(sim.state.persona, pm25, season.cigarettes);
    return Math.max(s.brain, s.lungs, s.heart);
  }, [sim.state.persona, pm25, season.cigarettes]);

  return (
    <div className="min-h-screen bg-canvas" lang={lang}>
      <Header air={air} />
      <main className="mx-auto max-w-md space-y-12 px-4 pb-16 pt-5 md:border-x md:border-white/[0.06]">
        <Hero
          district={district}
          setDistrict={setDistrict}
          mode={mode}
          setMode={setMode}
          pm25={pm25}
          modeValues={modeValues}
          usingFallback={air?.source === 'fallback'}
        />
        <Simulator
          sim={sim.state}
          season={season}
          pm25={pm25}
          onPersona={sim.setPersona}
          onAge={sim.setAge}
          onWinters={sim.setWinters}
          onActivity={sim.setActivity}
        />
        <ShareBlock
          stats={{
            persona: sim.state.persona,
            winters: season.winters,
            cigarettes: season.cigarettes,
            packs: season.packs,
          }}
          severity={shareSeverity}
        />
        <TrapsCarousel />
        <SurvivalGuide />
        <Footer />
      </main>
    </div>
  );
}
