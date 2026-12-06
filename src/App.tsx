import {KeyRound} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {CelebrationExperience} from './components/CelebrationExperience';
import type {AuthSession} from './components/CreatorStudioModal';
import {CreatorStudioModal} from './components/CreatorStudioModal';
import {FirstPhotoSection} from './components/FirstPhotoSection';
import {KidsPartyExperience} from './components/KidsPartyExperience';
import {LanguageSwitcher} from './components/LanguageSwitcher';
import {LiveCounterSection} from './components/LiveCounterSection';
import {PolaroidCarouselSection} from './components/PolaroidCarouselSection';
import {RetroCassetteSection} from './components/RetroCassetteSection';
import {ThemeSwitcher} from './components/ThemeSwitcher';
import {WaxSealEnvelopeSection} from './components/WaxSealEnvelopeSection';
import {WelcomeScreen} from './components/WelcomeScreen';
import {localizeCreationForView, TRANSLATIONS} from './i18n/translations';
import type {
  CreationData,
  CreationTheme,
  RsvpEntry,
  SupportedLang,
} from './types/letter';

const FALLBACK_SAMPLES: Record<CreationTheme, CreationData> = {
  love: {
    id: 'greg-cris',
    theme: 'love',
    defaultLang: 'es',
    welcomeTitle: 'Para el amor de mi vida',
    fromSignature: 'de Greg',
    honoreeName: 'Cris',
    honoreeAge: '',
    primaryButtonLabel: 'Te amo ♥',
    secondaryButtonLabel: 'No',
    specialDateISO: '2025-11-12',
    startDateTimeISO: '2025-11-12T19:30',
    coupleNames: 'Greg & Cris',
    firstPhotoUrl: '/src/assets/images/first_photo_together_1796527477108.jpg',
    firstPhotoCaption: 'Primera foto juntos',
    songLabel: 'Nuestra canción',
    songSubtitle: 'Édith Piaf — La Vie En Rose',
    songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
    counterSubtitle: '365 DÍAS A TU LADO',
    polaroids: [
      {
        id: 'p1',
        imageUrl: '/src/assets/images/polaroid_cafe_morning_1796527477186.jpg',
        caption: 'Cafés lentos de domingo',
        names: 'Greg & Cris',
      },
      {
        id: 'p2',
        imageUrl: '/src/assets/images/polaroid_coastal_sunset_1796527478229.jpg',
        caption: 'Atardecer frente al mar',
        names: 'Greg & Cris',
      },
      {
        id: 'p3',
        imageUrl: '/src/assets/images/polaroid_evening_walk_1796527478042.jpg',
        caption: 'Bajo la lluvia de noviembre',
        names: 'Greg & Cris',
      },
    ],
    envelopeHint: 'Hay algo dentro para ti',
    letterTitle: 'Mi amor,',
    letterBody:
      'Desde aquella tarde de noviembre en que nuestras miradas encontraron calma en medio del ruido, cada día contigo se ha convertido en mi lugar favorito en el mundo.\n\nGracias por las risas compartidas frente a dos tazas de café, por tu mano sosteniendo la mía cuando la ciudad se enfría, y por recordarme que lo extraordinario vive en los detalles pequeños que construimos juntos.\n\nNo importa cuántas páginas pasen ni cuántos inviernos lleguen: siempre quiero volver a elegirte, con la misma ternura del primer día.',
    finalQuestion: '¿Te gustaría seguir escribiendo nuestra historia?',
    acceptButtonLabel: 'Sí, quiero ♥',
    acceptConfirmation:
      'Por mil capítulos más a tu lado. Gracias por hacer de cada día un hogar.',
    closingLabel: 'HECHO CON AMOR',
    closingSignature: 'TUYO',
    closingPhotoUrl: '/src/assets/images/closing_hands_letter_1796527478486.jpg',
    eventVenue: '',
    eventAddress: '',
    eventMapUrl: '',
    eventTimeLabel: '',
    eventNote: '',
    rsvpEnabled: false,
    rsvpEntries: [],
    isSample: true,
  },
  kids: {
    id: 'leo-7',
    theme: 'kids',
    defaultLang: 'es',
    welcomeTitle: '¡Leo cumple 7 años!',
    fromSignature: 'Acompáñanos a una tarde llena de juegos y pastel',
    honoreeName: 'Leo',
    honoreeAge: '7',
    primaryButtonLabel: '¡Abrir invitación!',
    secondaryButtonLabel: 'Más tarde',
    specialDateISO: '2027-05-15',
    startDateTimeISO: '2027-05-15T16:00',
    coupleNames: 'Fiesta de Leo',
    firstPhotoUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
    firstPhotoCaption: '¡Listos para celebrar en grande!',
    songLabel: 'Canción de la fiesta',
    songSubtitle: 'Música alegre para bailar y jugar',
    songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
    counterSubtitle: 'FALTA MUY POCO PARA CELEBRAR',
    polaroids: [
      {
        id: 'k1',
        imageUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
        caption: 'Pastel, globos y piñata en el jardín',
        names: 'Leo · 7 años',
      },
    ],
    envelopeHint: '',
    letterTitle: '¡Te esperamos!',
    letterBody: '',
    finalQuestion: '',
    acceptButtonLabel: '',
    acceptConfirmation: '',
    closingLabel: '',
    closingSignature: '',
    closingPhotoUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
    eventVenue: 'Jardín El Bosque Encantado',
    eventAddress: 'Calle de los Pinos 148, Zona Jardines',
    eventMapUrl: 'https://maps.google.com/?q=Jardin+El+Bosque',
    eventTimeLabel: '16:00 – 20:00 hrs',
    eventNote:
      'Habrá mesa de frutas, snacks saludables y área de juegos supervisada.',
    rsvpEnabled: true,
    rsvpEntries: [],
    isSample: true,
  },
  celebration: {
    id: 'gala-sofia',
    theme: 'celebration',
    defaultLang: 'es',
    welcomeTitle: 'Los 30 de Sofía',
    fromSignature: 'Una noche para brindar por todo lo vivido y lo que viene',
    honoreeName: 'Sofía',
    honoreeAge: '30',
    primaryButtonLabel: 'Ver invitación',
    secondaryButtonLabel: '',
    specialDateISO: '2027-06-20',
    startDateTimeISO: '2027-06-20T20:30',
    coupleNames: 'Celebración de Sofía',
    firstPhotoUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
    firstPhotoCaption: 'Brindis bajo las luces de verano',
    songLabel: 'Banda sonora de la noche',
    songSubtitle: 'Édith Piaf — La Vie En Rose',
    songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
    counterSubtitle: 'CUENTA REGRESIVA PARA EL BRINDIS',
    polaroids: [
      {
        id: 'c1',
        imageUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
        caption: 'Cena y música en terraza',
        names: 'Sofía · 30 Años',
      },
    ],
    envelopeHint: '',
    letterTitle: 'Queridos amigos,',
    letterBody:
      'Treinta años se sienten mejor cuando se celebran rodeados de quienes han sido hogar, risa y compañía en cada etapa.',
    finalQuestion: '',
    acceptButtonLabel: '',
    acceptConfirmation: '',
    closingLabel: '',
    closingSignature: '',
    closingPhotoUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
    eventVenue: 'Terraza Mirador Belvedere',
    eventAddress: 'Paseo de la Reforma 412, Piso 8',
    eventMapUrl: 'https://maps.google.com/?q=Terraza+Mirador',
    eventTimeLabel: '20:30 hrs · Cena & Brindis',
    eventNote: 'Código de vestimenta: cóctel elegante.',
    rsvpEnabled: true,
    rsvpEntries: [],
    isSample: true,
  },
};

export default function App() {
  const [lang, setLang] = useState<SupportedLang>('es');
  const [rawCreation, setRawCreation] = useState<CreationData>(FALLBACK_SAMPLES.love);
  const [samples, setSamples] = useState<Record<CreationTheme, CreationData>>(FALLBACK_SAMPLES);
  const [enteredLove, setEnteredLove] = useState(false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [hasExplicitSlug, setHasExplicitSlug] = useState(false);
  // Token stored strictly in React memory (never localStorage/sessionStorage)
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const storyStartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawSlug = (params.get('id') || params.get('letter') || '').trim().toLowerCase();
    const isCustomSlug = Boolean(rawSlug && /^[a-z0-9-]{3,64}$/.test(rawSlug));
    setHasExplicitSlug(isCustomSlug);

    fetch('/api/samples')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {samples?: CreationData[]} | null) => {
        if (data?.samples) {
          const map: Record<CreationTheme, CreationData> = {...FALLBACK_SAMPLES};
          for (const item of data.samples) {
            map[item.theme] = item;
          }
          setSamples(map);
          if (!isCustomSlug) {
            setRawCreation(map.love);
          }
        }
      })
      .catch(() => {});

    if (isCustomSlug) {
      fetch(`/api/creations/${rawSlug}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: {creation?: CreationData} | null) => {
          if (data?.creation) {
            setRawCreation(data.creation);
            setLang(data.creation.defaultLang);
          }
        })
        .catch(() => {});
    }
  }, []);

  const handleLanguageChange = (nextLang: SupportedLang) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
  };

  const handleSelectThemeSample = (nextTheme: CreationTheme) => {
    const targetSample = samples[nextTheme] || FALLBACK_SAMPLES[nextTheme];
    setRawCreation(targetSample);
    setEnteredLove(false);
    setHasExplicitSlug(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('id');
    url.searchParams.delete('letter');
    window.history.replaceState({}, '', url.toString());
  };

  const handleEnterLove = () => {
    setEnteredLove(true);
    window.setTimeout(() => {
      storyStartRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 120);
  };

  const handleSelectCreation = useCallback((creation: CreationData) => {
    setRawCreation(creation);
    setLang(creation.defaultLang);
    setEnteredLove(false);
    setHasExplicitSlug(true);
    const url = new URL(window.location.href);
    url.searchParams.delete('letter');
    url.searchParams.set('id', creation.id);
    window.history.replaceState({}, '', url.toString());
  }, []);

  const handleRsvpAdded = (entries: RsvpEntry[]) => {
    setRawCreation((prev) => ({
      ...prev,
      rsvpEntries: entries,
    }));
  };

  const t = TRANSLATIONS[lang];
  const creation = localizeCreationForView(rawCreation, lang);

  // Theme wrapper styles
  let shellClass = 'min-h-screen paper-grain-bg text-[#2B211E] flex flex-col';
  let footerClass =
    'w-full max-w-4xl mx-auto px-6 py-10 border-t border-[#2B211E]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6C5A53]';
  let brandClass =
    'font-editorial italic text-xl sm:text-2xl text-[#2B211E] whitespace-nowrap shrink-0';

  if (creation.theme === 'kids') {
    shellClass =
      'min-h-screen bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-[#FFFBEB] text-slate-900 flex flex-col';
    footerClass =
      'w-full max-w-4xl mx-auto px-6 py-10 border-t border-sky-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600';
    brandClass =
      'font-ui font-extrabold text-lg sm:text-xl text-[#0284C7] whitespace-nowrap shrink-0';
  } else if (creation.theme === 'celebration') {
    shellClass =
      'min-h-screen bg-[#111318] text-[#F5EFE6] flex flex-col';
    footerClass =
      'w-full max-w-4xl mx-auto px-6 py-10 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8AFA2]';
    brandClass =
      'font-editorial italic text-xl sm:text-2xl text-[#D4AF37] whitespace-nowrap shrink-0';
  }

  const clientBtnClass =
    creation.theme === 'celebration'
      ? 'border-[#D4AF37]/30 bg-[#1A1D25]/90 text-[#E6D6A2] hover:border-[#D4AF37] hover:text-[#F5EFE6] focus-visible:ring-[#D4AF37]'
      : creation.theme === 'kids'
        ? 'border-[#0284C7]/25 bg-white/90 text-[#0284C7] hover:border-[#0284C7] hover:bg-sky-50 focus-visible:ring-[#0284C7]'
        : 'border-[#2B211E]/18 bg-[#FAF8F3]/90 text-[#6C5A53] hover:border-[#7A2E2E] hover:text-[#7A2E2E] focus-visible:ring-[#7A2E2E]';

  return (
    <div className={shellClass}>
      {/* Top Bar: Brand + Theme Switcher + Language Switcher + Discreet Acceso Cliente */}
      <header className="w-full max-w-5xl mx-auto px-5 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-3">
        <span className={brandClass}>{t.brandName}</span>

        <div className="flex flex-wrap items-center justify-end gap-2.5 sm:gap-3">
          {(!hasExplicitSlug || creation.isSample) && (
            <ThemeSwitcher
              activeTheme={creation.theme}
              onSelectTheme={handleSelectThemeSample}
              t={t}
            />
          )}
          <LanguageSwitcher
            lang={lang}
            onChange={handleLanguageChange}
            theme={creation.theme}
          />
          <button
            type="button"
            onClick={() => setCreatorOpen(true)}
            aria-label={t.headerClientAccessBtn}
            className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-md border text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${clientBtnClass}`}
          >
            <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {authSession ? t.headerClientUnlockedBtn : t.headerClientAccessBtn}
            </span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {creation.theme === 'love' && (
          <>
            <WelcomeScreen
              welcomeTitle={creation.welcomeTitle}
              fromSignature={creation.fromSignature}
              primaryLabel={creation.primaryButtonLabel}
              secondaryLabel={creation.secondaryButtonLabel}
              dodgePhrases={t.welcomeDodgePhrases}
              hintText={t.tapToEnterHint}
              onEnter={handleEnterLove}
            />

            <AnimatePresence>
              {enteredLove && (
                <motion.div
                  ref={storyStartRef}
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  transition={{duration: 0.6}}
                  className="divide-y divide-[#2B211E]/10"
                >
                  <FirstPhotoSection
                    specialDateISO={creation.specialDateISO}
                    photoUrl={creation.firstPhotoUrl}
                    caption={creation.firstPhotoCaption}
                    coupleNames={creation.coupleNames}
                    lang={lang}
                  />

                  <RetroCassetteSection
                    songLabel={creation.songLabel}
                    songSubtitle={creation.songSubtitle}
                    songUrl={creation.songUrl}
                    t={t}
                  />

                  <LiveCounterSection
                    startDateTimeISO={creation.startDateTimeISO}
                    counterSubtitle={creation.counterSubtitle}
                    isSample={creation.isSample}
                    t={t}
                  />

                  <PolaroidCarouselSection
                    polaroids={creation.polaroids}
                    coupleNames={creation.coupleNames}
                    t={t}
                  />

                  <WaxSealEnvelopeSection
                    envelopeHint={creation.envelopeHint}
                    letterTitle={creation.letterTitle}
                    letterBody={creation.letterBody}
                    finalQuestion={creation.finalQuestion}
                    acceptButtonLabel={creation.acceptButtonLabel}
                    acceptConfirmation={creation.acceptConfirmation}
                    closingLabel={creation.closingLabel}
                    closingSignature={creation.closingSignature}
                    closingPhotoUrl={creation.closingPhotoUrl}
                    coupleNames={creation.coupleNames}
                    t={t}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        {creation.theme === 'kids' && (
          <KidsPartyExperience
            creation={creation}
            lang={lang}
            t={t}
            onRsvpAdded={handleRsvpAdded}
          />
        )}

        {creation.theme === 'celebration' && (
          <CelebrationExperience
            creation={creation}
            lang={lang}
            t={t}
            onRsvpAdded={handleRsvpAdded}
          />
        )}
      </main>

      {/* Discreet Footer with Creator / Edit Trigger */}
      <footer className={footerClass}>
        <div className="flex items-center gap-2">
          <span>{t.brandName}</span>
          <span aria-hidden="true">·</span>
          <span>{t.footerNote}</span>
        </div>

        <button
          type="button"
          onClick={() => setCreatorOpen(true)}
          className={`min-h-[40px] px-3 py-1.5 text-xs underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 ${
            creation.theme === 'celebration'
              ? 'text-[#D4AF37] hover:text-[#F5EFE6] focus-visible:ring-[#D4AF37]'
              : creation.theme === 'kids'
                ? 'text-[#0284C7] hover:text-[#E11D48] focus-visible:ring-[#0284C7]'
                : 'text-[#6C5A53] hover:text-[#7A2E2E] focus-visible:ring-[#7A2E2E]'
          }`}
        >
          {t.footerCreatorButton}
        </button>
      </footer>

      <CreatorStudioModal
        isOpen={creatorOpen}
        onClose={() => setCreatorOpen(false)}
        activeLang={lang}
        currentCreation={rawCreation}
        authSession={authSession}
        onAuthSuccess={(session) => setAuthSession(session)}
        onLogout={() => setAuthSession(null)}
        onSelectCreation={handleSelectCreation}
        t={t}
      />
    </div>
  );
}
