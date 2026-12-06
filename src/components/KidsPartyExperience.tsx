import {
  AlertCircle,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Music,
  Play,
  Send,
  Users,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {FormEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {formatSpecialDate} from '../i18n/translations';
import type {UITranslations} from '../i18n/translations';
import type {CreationData, RsvpEntry, SupportedLang} from '../types/letter';
import {extractYouTubeVideoId, isSafeOptionalHttpsUrl} from '../types/letter';
import {PolaroidCarouselSection} from './PolaroidCarouselSection';
import {ResilientPhoto} from './ResilientPhoto';

interface KidsPartyExperienceProps {
  creation: CreationData;
  lang: SupportedLang;
  t: UITranslations;
  onRsvpAdded: (entries: RsvpEntry[]) => void;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeCountdown(targetISO: string, nowMs: number): CountdownParts {
  const targetMs = Date.parse(targetISO);
  if (Number.isNaN(targetMs) || targetMs <= nowMs) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true};
  }
  const diffSec = Math.floor((targetMs - nowMs) / 1000);
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;
  return {days, hours, minutes, seconds, arrived: false};
}

export function KidsPartyExperience({
  creation,
  lang,
  t,
  onRsvpAdded,
}: KidsPartyExperienceProps) {
  const [opened, setOpened] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  const detailsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = computeCountdown(creation.startDateTimeISO, nowMs);
  const formattedDate = formatSpecialDate(creation.specialDateISO, lang);

  const trimmedSong = (creation.songUrl || '').trim();
  const youtubeId = trimmedSong ? extractYouTubeVideoId(trimmedSong) : null;
  const isEmptySong = trimmedSong.length === 0;
  const isInvalidSong = !isEmptySong && youtubeId === null;

  const safeMapUrl = isSafeOptionalHttpsUrl(creation.eventMapUrl)
    ? creation.eventMapUrl.trim()
    : '';

  const handleOpenInvitation = () => {
    setOpened(true);
    window.setTimeout(() => {
      detailsRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 120);
  };

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setRsvpError('');
    setRsvpSuccess(false);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/creations/${creation.id}/rsvp`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          guestName: guestName.trim(),
          guestCount,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        rsvpEntries?: RsvpEntry[];
        error?: string;
      };
      if (!res.ok || !data.rsvpEntries) {
        setRsvpError(data.error || 'Could not submit RSVP.');
        setSubmitting(false);
        return;
      }
      onRsvpAdded(data.rsvpEntries);
      setGuestName('');
      setGuestCount(2);
      setMessage('');
      setRsvpSuccess(true);
    } catch {
      setRsvpError('Connection error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-16">
      {/* Festive Hero Header */}
      <section className="relative overflow-hidden px-6 pt-10 pb-14 max-w-4xl mx-auto text-center">
        {/* Decorative lightweight balloons & stars (non-blocking) */}
        <div
          className="pointer-events-none flex items-center justify-center gap-6 mb-5"
          aria-hidden="true"
        >
          <svg width="36" height="48" viewBox="0 0 36 48">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill="#FACC15" />
            <path d="M18 35 Q16 42 20 47" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          </svg>
          <svg width="42" height="54" viewBox="0 0 42 54">
            <ellipse cx="21" cy="20" rx="16" ry="19" fill="#F43F5E" />
            <path d="M21 39 Q24 46 19 53" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          </svg>
          <svg width="36" height="48" viewBox="0 0 36 48">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill="#38BDF8" />
            <path d="M18 35 Q16 42 20 47" stroke="#0284C7" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {creation.honoreeAge && (
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E11D48] mb-2">
            {t.kidsAgeSuffix(creation.honoreeAge)}
          </p>
        )}

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 text-balance leading-[1.1]">
          {creation.welcomeTitle}
        </h1>

        {creation.fromSignature && (
          <p className="mt-4 text-lg sm:text-xl text-slate-600 max-w-xl mx-auto">
            {creation.fromSignature}
          </p>
        )}

        {/* Featured Party Photo */}
        <div className="mt-8 max-w-xl mx-auto rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-white">
          <ResilientPhoto
            src={creation.firstPhotoUrl}
            alt={creation.welcomeTitle}
            aspectClassName="aspect-[4/3]"
            className="w-full aspect-[4/3] object-cover"
          />
          {creation.firstPhotoCaption && (
            <p className="py-3 px-4 text-sm font-semibold text-[#0284C7]">
              {creation.firstPhotoCaption}
            </p>
          )}
        </div>

        {!opened && (
          <div className="mt-8">
            <button
              type="button"
              onClick={handleOpenInvitation}
              className="min-h-[48px] px-9 py-3.5 rounded-full bg-[#E11D48] text-white text-base font-bold shadow-md hover:bg-[#BE123C] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E11D48]"
            >
              {creation.primaryButtonLabel}
            </button>
          </div>
        )}
      </section>

      {/* Main Party Details & Interactive Sections */}
      <AnimatePresence>
        {(opened || true) && (
          <motion.div
            ref={detailsRef}
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45}}
            className="space-y-12 px-5 max-w-4xl mx-auto"
          >
            {/* Live Countdown Card */}
            <section className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0284C7] mb-5">
                {countdown.arrived ? t.countdownArrived : t.countdownTitleKids}
              </p>

              <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-lg mx-auto">
                {[
                  {val: countdown.days, label: t.counterUnits.days, bg: 'bg-sky-50 text-[#0284C7]'},
                  {val: countdown.hours, label: t.counterUnits.hours, bg: 'bg-amber-50 text-amber-700'},
                  {val: countdown.minutes, label: t.counterUnits.minutes, bg: 'bg-rose-50 text-[#E11D48]'},
                  {val: countdown.seconds, label: t.counterUnits.seconds, bg: 'bg-emerald-50 text-emerald-700'},
                ].map((unit) => (
                  <div key={unit.label} className={`rounded-2xl py-4 px-2 ${unit.bg}`}>
                    <div className="text-2xl sm:text-4xl font-extrabold tabular-nums">
                      {String(unit.val).padStart(2, '0')}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider opacity-85">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Event Data Card: Date, Time, Venue, Map & Note */}
            <section className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-6">
                {t.eventDetailsTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="rounded-2xl bg-sky-50/70 p-4 flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                      {t.eventDateLabel}
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900 capitalize">
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-amber-50/80 p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      {t.eventTimeLabel}
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {creation.eventTimeLabel || '16:00 hrs'}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-rose-50/80 p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                      {t.eventVenueLabel}
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {creation.eventVenue}
                    </p>
                    {creation.eventAddress && (
                      <p className="mt-0.5 text-xs text-slate-600">
                        {creation.eventAddress}
                      </p>
                    )}
                    {safeMapUrl && (
                      <a
                        href={safeMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:underline"
                      >
                        <span>{t.eventOpenMap}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {creation.eventNote && (
                <div className="mt-5 rounded-2xl bg-[#FEF9C3]/70 border border-amber-200 p-4 text-sm text-slate-800">
                  <span className="font-bold text-amber-900 mr-1.5">
                    {t.eventNoteLabel}:
                  </span>
                  <span>{creation.eventNote}</span>
                </div>
              )}
            </section>

            {/* Party YouTube Music / Video Section */}
            <section className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm text-center">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-12 h-12 rounded-2xl bg-[#FACC15] text-slate-900 flex items-center justify-center shrink-0">
                    <Music className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {creation.songLabel || t.themes.kids}
                    </h2>
                    {creation.songSubtitle && (
                      <p className="text-sm text-slate-600">{creation.songSubtitle}</p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPlayer((prev) => !prev)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#0284C7] text-white text-sm font-bold hover:bg-[#0369A1] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{showPlayer ? t.cassetteClosePlayer : t.cassettePlay}</span>
                </button>
              </div>

              {showPlayer && (
                <div className="mt-6">
                  {youtubeId && (
                    <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
                      <iframe
                        title={creation.songLabel}
                        src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    </div>
                  )}
                  {isEmptySong && (
                    <p className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-slate-700">
                      {t.cassetteEmptyUrl}
                    </p>
                  )}
                  {isInvalidSong && (
                    <div className="flex items-start gap-2.5 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-[#E11D48] text-left">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                      <p>{t.cassetteInvalidUrl}</p>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Photo Gallery */}
            {creation.polaroids.length > 0 && (
              <PolaroidCarouselSection
                polaroids={creation.polaroids}
                coupleNames={creation.coupleNames}
                t={t}
              />
            )}

            {/* RSVP Section */}
            {creation.rsvpEnabled && (
              <section className="rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-6">
                  {t.rsvpTitleKids}
                </h2>

                <form
                  onSubmit={handleRsvpSubmit}
                  className="max-w-xl mx-auto space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t.rsvpNameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        placeholder={t.rsvpNamePlaceholder}
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-sky-50/40 px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        {t.rsvpCountLabel}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                        }
                        className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-sky-50/40 px-3.5 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      {t.rsvpMessageLabel}
                    </label>
                    <textarea
                      rows={3}
                      maxLength={280}
                      placeholder={t.rsvpMessagePlaceholder}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-sky-50/40 p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>

                  {rsvpError && (
                    <p role="alert" className="text-xs font-semibold text-[#E11D48]">
                      {rsvpError}
                    </p>
                  )}

                  {rsvpSuccess && (
                    <div
                      role="status"
                      className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-800"
                    >
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.rsvpSuccessMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#E11D48] text-white text-sm font-bold hover:bg-[#BE123C] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? t.rsvpSubmitting : t.rsvpSubmitBtn}</span>
                  </button>
                </form>

                {/* Guestbook List */}
                {creation.rsvpEntries.length > 0 && (
                  <div className="mt-9 pt-7 border-t border-slate-100 max-w-xl mx-auto">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                      <span>{t.rsvpListTitle}</span>
                    </h3>
                    <div className="space-y-3">
                      {creation.rsvpEntries.slice(0, 12).map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-2xl bg-sky-50/60 border border-sky-100 px-4 py-3 text-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900">
                              {entry.guestName}
                            </span>
                            <span className="text-xs font-semibold text-[#0284C7] tabular-nums">
                              {entry.guestCount} {t.rsvpGuestsUnit}
                            </span>
                          </div>
                          {entry.message && (
                            <p className="mt-1 text-slate-700">{entry.message}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
