import {AlertCircle, Music, Pause, Play} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import {extractYouTubeVideoId} from '../types/letter';

interface RetroCassetteSectionProps {
  songLabel: string;
  songSubtitle: string;
  songUrl: string;
  t: UITranslations;
}

export function RetroCassetteSection({
  songLabel,
  songSubtitle,
  songUrl,
  t,
}: RetroCassetteSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const trimmedUrl = (songUrl || '').trim();
  const isEmptyUrl = trimmedUrl.length === 0;
  const youtubeId = !isEmptyUrl ? extractYouTubeVideoId(trimmedUrl) : null;
  const isInvalidUrl = !isEmptyUrl && youtubeId === null;
  const hasValidYouTube = youtubeId !== null;

  const reelsSpinning = isOpen && isPlaying && hasValidYouTube;

  const handleToggleCassette = () => {
    if (!isOpen) {
      setIsOpen(true);
      if (hasValidYouTube) {
        setIsPlaying(true);
      }
      return;
    }
    if (hasValidYouTube) {
      setIsPlaying((prev) => !prev);
    } else {
      setIsOpen(false);
    }
  };

  const handleClosePlayer = () => {
    setIsOpen(false);
    setIsPlaying(false);
  };

  return (
    <motion.section
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className="py-16 sm:py-20 px-6 max-w-xl mx-auto text-center"
    >
      <p className="text-xs uppercase tracking-[0.22em] text-[#6C5A53] mb-6">
        {t.cassetteTapHint}
      </p>

      {/* Interactive Retro Cassette Illustration */}
      <button
        type="button"
        onClick={handleToggleCassette}
        aria-expanded={isOpen}
        aria-label={`${songLabel} — ${reelsSpinning ? t.cassettePause : t.cassettePlay}`}
        className="group relative w-full max-w-[360px] mx-auto block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-[#F4F1EA] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
      >
        <div className="relative rounded-xl border border-[#2B211E]/25 bg-[#2B211E] p-4 sm:p-5 shadow-md">
          {/* Top cassette screw & track metadata */}
          <div className="flex items-center justify-between text-[#FAF8F3]/40 mb-2 px-1">
            <span className="w-2.5 h-2.5 rounded-full border border-[#FAF8F3]/30 flex items-center justify-center text-[7px]">
              +
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#FAF8F3]/50 font-ui">
              SIDE A · C-60
            </span>
            <span className="w-2.5 h-2.5 rounded-full border border-[#FAF8F3]/30 flex items-center justify-center text-[7px]">
              +
            </span>
          </div>

          {/* Paper Label */}
          <div className="rounded-md bg-[#FAF8F3] border border-[#2B211E]/15 px-4 py-3 text-left">
            <div className="flex items-center justify-between border-b border-[#7A2E2E]/30 pb-1.5">
              <span className="font-editorial italic text-xl sm:text-2xl font-semibold text-[#2B211E] truncate pr-2">
                {songLabel}
              </span>
              <span className="text-[10px] font-ui uppercase tracking-widest text-[#7A2E2E] font-semibold shrink-0">
                HI-FI
              </span>
            </div>

            {songSubtitle && (
              <p className="mt-1 text-xs text-[#6C5A53] truncate">
                {songSubtitle}
              </p>
            )}

            {/* Tape Window with Dual Spinning Reels */}
            <div className="mt-3 rounded bg-[#2B211E] px-4 py-2.5 flex items-center justify-between gap-3">
              {/* Left Reel */}
              <div
                className={`w-9 h-9 rounded-full border-2 border-[#FAF8F3]/80 bg-[#3B2E2A] flex items-center justify-center ${
                  reelsSpinning ? 'animate-reel' : 'animate-reel-paused'
                }`}
                aria-hidden="true"
              >
                <div className="w-3.5 h-3.5 rounded-full border border-[#FAF8F3]/70 flex items-center justify-center">
                  <div className="w-1 h-3.5 bg-[#FAF8F3]/70" />
                  <div className="w-3.5 h-1 bg-[#FAF8F3]/70 absolute" />
                </div>
              </div>

              {/* Magnetic Tape Bridge */}
              <div className="flex-1 h-5 rounded-sm bg-[#1E1614] border border-[#FAF8F3]/15 flex items-center justify-center overflow-hidden relative">
                <div className="w-full h-0.5 bg-[#7A2E2E]/70" />
                <div className="absolute inset-y-0 left-3 w-px bg-[#FAF8F3]/20" />
                <div className="absolute inset-y-0 right-3 w-px bg-[#FAF8F3]/20" />
              </div>

              {/* Right Reel */}
              <div
                className={`w-9 h-9 rounded-full border-2 border-[#FAF8F3]/80 bg-[#3B2E2A] flex items-center justify-center ${
                  reelsSpinning ? 'animate-reel' : 'animate-reel-paused'
                }`}
                aria-hidden="true"
              >
                <div className="w-3.5 h-3.5 rounded-full border border-[#FAF8F3]/70 flex items-center justify-center">
                  <div className="w-1 h-3.5 bg-[#FAF8F3]/70" />
                  <div className="w-3.5 h-1 bg-[#FAF8F3]/70 absolute" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom cassette bevel */}
          <div className="mt-3 flex items-center justify-center gap-6">
            <span className="w-2 h-2 rounded-full bg-[#FAF8F3]/25" />
            <div className="h-3 w-24 rounded-t bg-[#1E1614] border-t border-x border-[#FAF8F3]/15" />
            <span className="w-2 h-2 rounded-full bg-[#FAF8F3]/25" />
          </div>
        </div>
      </button>

      {/* Primary Play / Expand Bar */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleToggleCassette}
          className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-md border border-[#2B211E]/20 bg-[#FAF8F3] text-[#2B211E] text-xs font-medium tracking-wider uppercase hover:border-[#7A2E2E] hover:text-[#7A2E2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
        >
          {reelsSpinning ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.cassettePause}</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.cassettePlay}</span>
            </>
          )}
        </button>

        {isOpen && (
          <button
            type="button"
            onClick={handleClosePlayer}
            className="min-h-[42px] px-4 py-2 text-xs text-[#6C5A53] hover:text-[#2B211E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.cassetteClosePlayer}
          </button>
        )}
      </div>

      {/* Expanded Embedded YouTube Player or Safe Localized Notice */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{opacity: 0, y: 8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 4}}
            transition={{duration: 0.25}}
            className="mt-6 rounded-lg border border-[#2B211E]/15 bg-[#FAF8F3] p-4 shadow-sm text-left"
          >
            {hasValidYouTube && (
              <div className="aspect-video w-full overflow-hidden rounded border border-[#2B211E]/10 bg-[#2B211E]">
                <iframe
                  title={songLabel}
                  src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            )}

            {isEmptyUrl && (
              <div
                role="status"
                className="flex items-start gap-3 rounded border border-[#2B211E]/12 bg-[#F4F1EA] px-4 py-3.5 text-sm text-[#6C5A53]"
              >
                <Music
                  className="w-4 h-4 mt-0.5 text-[#7A2E2E] shrink-0"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{t.cassetteEmptyUrl}</p>
              </div>
            )}

            {isInvalidUrl && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded border border-[#7A2E2E]/25 bg-[#7A2E2E]/8 px-4 py-3.5 text-sm text-[#7A2E2E]"
              >
                <AlertCircle
                  className="w-4 h-4 mt-0.5 text-[#7A2E2E] shrink-0"
                  aria-hidden="true"
                />
                <p className="leading-relaxed">{t.cassetteInvalidUrl}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
