import {motion} from 'motion/react';
import {useEffect, useState} from 'react';
import type {UITranslations} from '../i18n/translations';

interface LiveCounterSectionProps {
  startDateTimeISO: string;
  counterSubtitle: string;
  isSample?: boolean;
  t: UITranslations;
}

interface ElapsedBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

function computeElapsed(startISO: string, now: Date): ElapsedBreakdown {
  const parsed = new Date(startISO);
  if (Number.isNaN(parsed.getTime()) || parsed.getTime() > now.getTime()) {
    return {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalDays: 0,
    };
  }

  const totalDays = Math.floor(
    (now.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24),
  );

  let years = now.getFullYear() - parsed.getFullYear();
  let months = now.getMonth() - parsed.getMonth();
  let days = now.getDate() - parsed.getDate();
  let hours = now.getHours() - parsed.getHours();
  let minutes = now.getMinutes() - parsed.getMinutes();
  let seconds = now.getSeconds() - parsed.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonthLastDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      0,
    ).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
    totalDays: Math.max(0, totalDays),
  };
}

export function LiveCounterSection({
  startDateTimeISO,
  counterSubtitle,
  isSample,
  t,
}: LiveCounterSectionProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const elapsed = computeElapsed(startDateTimeISO, now);

  // Analog clock hands synced to current time
  const secDeg = now.getSeconds() * 6;
  const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hourDeg = ((now.getHours() % 12) * 30) + now.getMinutes() * 0.5;

  const displaySubtitle = isSample
    ? t.daysByYourSideTemplate(elapsed.totalDays)
    : counterSubtitle || t.daysByYourSideTemplate(elapsed.totalDays);

  const items = [
    {value: elapsed.years, label: t.counterUnits.years},
    {value: elapsed.months, label: t.counterUnits.months},
    {value: elapsed.days, label: t.counterUnits.days},
    {value: elapsed.hours, label: t.counterUnits.hours},
    {value: elapsed.minutes, label: t.counterUnits.minutes},
    {value: elapsed.seconds, label: t.counterUnits.seconds},
  ];

  return (
    <motion.section
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.2}}
      transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
      className="py-16 sm:py-20 px-6 max-w-3xl mx-auto text-center"
    >
      {/* Minimalist Analog Clock */}
      <div className="mx-auto mb-5 w-16 h-16 flex items-center justify-center" aria-hidden="true">
        <svg viewBox="0 0 64 64" className="w-16 h-16">
          <circle
            cx="32"
            cy="32"
            r="29"
            fill="#FAF8F3"
            stroke="#2B211E"
            strokeWidth="1.25"
            strokeOpacity="0.45"
          />
          <circle cx="32" cy="7" r="1" fill="#2B211E" fillOpacity="0.5" />
          <circle cx="57" cy="32" r="1" fill="#2B211E" fillOpacity="0.5" />
          <circle cx="32" cy="57" r="1" fill="#2B211E" fillOpacity="0.5" />
          <circle cx="7" cy="32" r="1" fill="#2B211E" fillOpacity="0.5" />

          {/* Hour Hand */}
          <line
            x1="32"
            y1="32"
            x2="32"
            y2="18"
            stroke="#2B211E"
            strokeWidth="2"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 32 32)`}
          />
          {/* Minute Hand */}
          <line
            x1="32"
            y1="32"
            x2="32"
            y2="12"
            stroke="#2B211E"
            strokeWidth="1.4"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 32 32)`}
          />
          {/* Second Hand */}
          <line
            x1="32"
            y1="36"
            x2="32"
            y2="10"
            stroke="#7A2E2E"
            strokeWidth="1"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 32 32)`}
          />
          <circle cx="32" cy="32" r="2.2" fill="#7A2E2E" />
        </svg>
      </div>

      <p className="text-xs font-ui font-medium tracking-[0.22em] uppercase text-[#7A2E2E]">
        {displaySubtitle}
      </p>

      <p className="mt-6 font-editorial italic text-2xl sm:text-3xl text-[#2B211E]">
        {t.counterLead}
      </p>

      {/* Live 6-Unit Time Grid */}
      <div className="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 max-w-2xl mx-auto">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#2B211E]/12 bg-[#FAF8F3] py-4 px-2 shadow-[0_1px_2px_rgba(43,33,30,0.04)]"
          >
            <div className="font-ui text-2xl sm:text-3xl font-semibold tabular-nums text-[#2B211E]">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#6C5A53]">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-7 font-editorial italic text-2xl sm:text-3xl text-[#2B211E]">
        {t.counterClosing}
      </p>
    </motion.section>
  );
}
