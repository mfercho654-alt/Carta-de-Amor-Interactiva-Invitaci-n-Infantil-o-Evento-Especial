import {ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {PointerEvent} from 'react';
import {useRef, useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import type {PolaroidItem} from '../types/letter';
import {ResilientPhoto} from './ResilientPhoto';

interface PolaroidCarouselSectionProps {
  polaroids: PolaroidItem[];
  coupleNames: string;
  t: UITranslations;
}

export function PolaroidCarouselSection({
  polaroids,
  coupleNames,
  t,
}: PolaroidCarouselSectionProps) {
  const [index, setIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  if (!polaroids || polaroids.length === 0) {
    return null;
  }

  const safeIndex = Math.min(index, polaroids.length - 1);
  const current = polaroids[safeIndex];

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + polaroids.length) % polaroids.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % polaroids.length);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (delta > 45) {
      goPrev();
    } else if (delta < -45) {
      goNext();
    }
  };

  return (
    <motion.section
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className="py-16 sm:py-20 px-6 max-w-2xl mx-auto text-center"
      aria-label={t.polaroidSectionLabel}
    >
      <div className="relative flex items-center justify-center gap-3 sm:gap-6">
        {/* Previous Button */}
        {polaroids.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.polaroidPrev}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-[#2B211E]/20 bg-[#FAF8F3] text-[#2B211E] hover:border-[#7A2E2E] hover:text-[#7A2E2E] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        {/* Polaroid Card with Swipe Support */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="w-full max-w-[330px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + safeIndex}
              initial={{opacity: 0, scale: 0.97, rotate: -1}}
              animate={{opacity: 1, scale: 1, rotate: safeIndex % 2 === 0 ? -0.6 : 0.6}}
              exit={{opacity: 0, scale: 0.97}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="bg-[#FAF8F3] p-3.5 pb-7 sm:p-4 sm:pb-8 rounded-sm border border-[#2B211E]/12 shadow-[0_8px_24px_rgba(43,33,30,0.08)]"
            >
              <div className="overflow-hidden bg-[#EAE3D5] border border-[#2B211E]/10">
                <ResilientPhoto
                  src={current.imageUrl}
                  alt={current.caption || current.names || coupleNames}
                  aspectClassName="aspect-square"
                  className="w-full aspect-square object-cover pointer-events-none"
                />
              </div>

              <div className="mt-5 px-2 text-center">
                <p className="font-editorial italic text-2xl text-[#2B211E] leading-tight">
                  {current.names || coupleNames}
                </p>
                {current.caption && (
                  <p className="mt-1.5 text-xs text-[#6C5A53] tracking-wide">
                    {current.caption}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Button */}
        {polaroids.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.polaroidNext}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-[#2B211E]/20 bg-[#FAF8F3] text-[#2B211E] hover:border-[#7A2E2E] hover:text-[#7A2E2E] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Indicator Dots */}
      {polaroids.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-1">
          {polaroids.map((item, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={item.id + idx}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`${t.polaroidSectionLabel} ${idx + 1}`}
                aria-current={active ? 'true' : undefined}
                className="min-h-[40px] min-w-[28px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E] rounded"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    active ? 'w-6 bg-[#7A2E2E]' : 'w-2 bg-[#2B211E]/25'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </motion.section>
  );
}
