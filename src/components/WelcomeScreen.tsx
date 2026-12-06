import {motion} from 'motion/react';
import {useState} from 'react';

interface WelcomeScreenProps {
  welcomeTitle: string;
  fromSignature: string;
  primaryLabel: string;
  secondaryLabel: string;
  dodgePhrases: string[];
  hintText: string;
  onEnter: () => void;
}

const DODGE_OFFSETS = [
  {x: 64, y: -26},
  {x: -68, y: 22},
  {x: 52, y: 34},
  {x: -54, y: -32},
  {x: 74, y: 8},
];

export function WelcomeScreen({
  welcomeTitle,
  fromSignature,
  primaryLabel,
  secondaryLabel,
  dodgePhrases,
  hintText,
  onEnter,
}: WelcomeScreenProps) {
  const [dodgeCount, setDodgeCount] = useState(0);

  const handleDodge = () => {
    setDodgeCount((prev) => prev + 1);
  };

  const currentOffset =
    dodgeCount === 0
      ? {x: 0, y: 0}
      : DODGE_OFFSETS[(dodgeCount - 1) % DODGE_OFFSETS.length];

  const currentSecondaryText =
    dodgeCount === 0
      ? secondaryLabel
      : dodgePhrases[(dodgeCount - 1) % dodgePhrases.length];

  return (
    <section className="min-h-[88vh] flex flex-col items-center justify-center px-6 py-16 text-center">
      <motion.div
        initial={{opacity: 0, y: 16}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
        className="w-full max-w-xl mx-auto flex flex-col items-center"
      >
        {/* Gently beating wax-burgundy heart */}
        <div className="mb-8 animate-heartbeat" aria-hidden="true">
          <svg
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="#7A2E2E"
            className="drop-shadow-sm"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium text-[#2B211E] leading-[1.12] tracking-tight text-balance">
          {welcomeTitle}
        </h1>

        <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#6C5A53]">
          {fromSignature}
        </p>

        <div className="w-16 h-px bg-[#2B211E]/20 my-8" aria-hidden="true" />

        <p className="text-xs uppercase tracking-[0.2em] text-[#6C5A53] mb-8">
          {hintText}
        </p>

        {/* Action buttons with safe bounded playful dodge area */}
        <div className="relative flex flex-wrap items-center justify-center gap-5 min-h-[104px] w-full max-w-md py-4">
          <button
            type="button"
            onClick={onEnter}
            className="min-h-[46px] px-8 py-3 rounded-md bg-[#7A2E2E] text-[#FAF8F3] font-ui text-sm font-medium tracking-wide shadow-sm hover:bg-[#652424] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A2E2E] focus-visible:ring-offset-[#F4F1EA]"
          >
            {primaryLabel}
          </button>

          <motion.button
            type="button"
            onMouseEnter={handleDodge}
            onClick={handleDodge}
            animate={{x: currentOffset.x, y: currentOffset.y}}
            transition={{type: 'spring', stiffness: 280, damping: 20}}
            className="min-h-[46px] px-6 py-3 rounded-md border border-[#2B211E]/25 bg-[#FAF8F3] text-[#6C5A53] font-ui text-sm font-medium hover:text-[#2B211E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A2E2E]"
          >
            {currentSecondaryText}
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
