import {motion} from 'motion/react';
import {formatShortDayMonth} from '../i18n/translations';
import type {SupportedLang} from '../types/letter';
import {ResilientPhoto} from './ResilientPhoto';

interface FirstPhotoSectionProps {
  specialDateISO: string;
  photoUrl: string;
  caption: string;
  coupleNames: string;
  lang: SupportedLang;
}

export function FirstPhotoSection({
  specialDateISO,
  photoUrl,
  caption,
  coupleNames,
  lang,
}: FirstPhotoSectionProps) {
  const formattedDate = formatShortDayMonth(specialDateISO, lang);

  return (
    <motion.section
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className="py-16 sm:py-20 px-6 max-w-2xl mx-auto text-center"
    >
      <div className="flex items-center justify-center gap-4 mb-8">
        <span className="h-px w-10 bg-[#2B211E]/20" aria-hidden="true" />
        <h2 className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[#2B211E] capitalize">
          {formattedDate}
        </h2>
        <span className="h-px w-10 bg-[#2B211E]/20" aria-hidden="true" />
      </div>

      {/* Main photo softly feathered into warm cream paper */}
      <div className="relative mx-auto max-w-md">
        <div className="photo-feather overflow-hidden">
          <ResilientPhoto
            src={photoUrl}
            alt={`${coupleNames} — ${caption}`}
            aspectClassName="aspect-[3/4]"
            className="w-full aspect-[3/4] object-cover"
          />
        </div>
      </div>

      <p className="mt-5 font-editorial italic text-xl text-[#6C5A53]">
        {caption}
      </p>
    </motion.section>
  );
}
