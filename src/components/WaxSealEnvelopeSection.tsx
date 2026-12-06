import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import type {UITranslations} from '../i18n/translations';
import {ResilientPhoto} from './ResilientPhoto';

interface WaxSealEnvelopeSectionProps {
  envelopeHint: string;
  letterTitle: string;
  letterBody: string;
  finalQuestion: string;
  acceptButtonLabel: string;
  acceptConfirmation: string;
  closingLabel: string;
  closingSignature: string;
  closingPhotoUrl: string;
  coupleNames: string;
  t: UITranslations;
}

export function WaxSealEnvelopeSection({
  envelopeHint,
  letterTitle,
  letterBody,
  finalQuestion,
  acceptButtonLabel,
  acceptConfirmation,
  closingLabel,
  closingSignature,
  closingPhotoUrl,
  coupleNames,
  t,
}: WaxSealEnvelopeSectionProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  const paragraphs = letterBody
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="py-16 sm:py-24 px-6 max-w-2xl mx-auto text-center">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="closed-envelope"
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-md mx-auto"
          >
            <p className="font-editorial italic text-2xl text-[#2B211E] mb-6">
              {envelopeHint}
            </p>

            {/* Cream Envelope with Burgundy Wax Seal */}
            <button
              type="button"
              onClick={() => setIsOpened(true)}
              aria-label={t.envelopeOpenLabel}
              className="group relative w-full aspect-[16/11] rounded-md border border-[#2B211E]/20 bg-[#EAE3D5] shadow-[0_10px_30px_rgba(43,33,30,0.09)] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-[#F4F1EA] transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Envelope Fold Lines (SVG) */}
              <svg
                viewBox="0 0 400 275"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Bottom & Side Flaps */}
                <polygon
                  points="0,275 200,130 400,275"
                  fill="#E4DCCB"
                  stroke="#2B211E"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <polygon
                  points="0,0 200,155 400,0"
                  fill="#F1ECE1"
                  stroke="#2B211E"
                  strokeOpacity="0.16"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Circular Burgundy Wax Seal */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full pt-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#7A2E2E] shadow-[0_6px_14px_rgba(91,30,30,0.38)] border-2 border-[#5B1E1E]/60 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#FAF8F3]/25 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="#FAF8F3"
                      fillOpacity="0.9"
                      aria-hidden="true"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
              </div>
            </button>

            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#6C5A53]">
              {t.envelopeTapToOpen}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="opened-letter"
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="text-left"
          >
            {/* Stationery Letter Paper */}
            <article className="rounded-sm border border-[#2B211E]/15 bg-[#FAF8F3] px-6 py-10 sm:px-12 sm:py-14 shadow-[0_12px_36px_rgba(43,33,30,0.06)]">
              <div className="flex items-center justify-between border-b border-[#2B211E]/10 pb-5 mb-8">
                <h3 className="font-editorial italic text-3xl sm:text-4xl text-[#2B211E]">
                  {letterTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="min-h-[38px] px-3 text-xs text-[#6C5A53] hover:text-[#2B211E] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t.envelopeCloseLabel}
                </button>
              </div>

              {/* Letter Prose (safe React text rendering, optimal reading measure) */}
              <div className="max-w-prose mx-auto space-y-5 font-editorial text-xl sm:text-[22px] leading-[1.7] text-[#2B211E]">
                {paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#7A2E2E]'
                        : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Interactive Final Question */}
              <div className="mt-12 pt-9 border-t border-[#2B211E]/12 text-center">
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#2B211E] text-balance">
                  {finalQuestion}
                </p>

                <div className="mt-7">
                  {!isAccepted ? (
                    <button
                      type="button"
                      onClick={() => setIsAccepted(true)}
                      className="min-h-[48px] px-9 py-3 rounded-md bg-[#7A2E2E] text-[#FAF8F3] font-ui text-sm font-medium tracking-wide shadow-sm hover:bg-[#652424] active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-[#FAF8F3]"
                    >
                      {acceptButtonLabel}
                    </button>
                  ) : (
                    <motion.div
                      initial={{opacity: 0, scale: 0.96}}
                      animate={{opacity: 1, scale: 1}}
                      transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
                      className="max-w-md mx-auto py-4 px-5 rounded-md border border-[#7A2E2E]/25 bg-[#F4F1EA]/70"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-[#7A2E2E] font-medium mb-2">
                        {t.acceptedBadge}
                      </p>
                      <p className="font-editorial italic text-xl sm:text-2xl text-[#2B211E]">
                        {acceptConfirmation}
                      </p>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Final Signature */}
              <div className="mt-12 pt-8 border-t border-[#2B211E]/10 text-center">
                <p className="text-xs uppercase tracking-[0.25em] text-[#6C5A53]">
                  {closingLabel}
                </p>
                <p className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold tracking-wider text-[#7A2E2E]">
                  {closingSignature}
                </p>
              </div>
            </article>

            {/* Closing Photograph */}
            <div className="mt-14 max-w-md mx-auto text-center">
              <div className="photo-feather overflow-hidden">
                <ResilientPhoto
                  src={closingPhotoUrl}
                  alt={coupleNames}
                  aspectClassName="aspect-[4/3]"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
