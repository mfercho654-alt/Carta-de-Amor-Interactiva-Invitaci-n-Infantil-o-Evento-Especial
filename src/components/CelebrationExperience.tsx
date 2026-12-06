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
  Sparkles,
} from 'lucide-react';
import {motion} from 'motion/react';
import type {FormEvent} from 'react';
import {useEffect, useState} from 'react';
import {formatSpecialDate} from '../i18n/translations';
import type {UITranslations} from '../i18n/translations';
import type {CreationData, RsvpEntry, SupportedLang} from '../types/letter';
import {extractYouTubeVideoId, isSafeOptionalHttpsUrl} from '../types/letter';
import {ResilientPhoto} from './ResilientPhoto';

interface CelebrationExperienceProps {
  creation: CreationData;
  lang: SupportedLang;
  t: UITranslations;
  onRsvpAdded: (entries: RsvpEntry[]) => void;
}

function computeCountdown(targetISO: string, nowMs: number) {
  const targetMs = Date.parse(targetISO);
  if (Number.isNaN(targetMs) || targetMs <= nowMs) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true};
  }
  const diffSec = Math.floor((targetMs - nowMs) / 1000);
  return {
    days: Math.floor(diffSec / 86400),
    hours: Math.floor((diffSec % 86400) / 3600),
    minutes: Math.floor((diffSec % 3600) / 60),
    seconds: diffSec % 60,
    arrived: false,
  };
}

export function CelebrationExperience({
  creation,
  lang,
  t,
  onRsvpAdded,
}: CelebrationExperienceProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [showPlayer, setShowPlayer] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);

  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [rsvpError, setRsvpError] = useState('');
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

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

  const gallery =
    creation.polaroids.length > 0
      ? creation.polaroids
      : [
          {
            id: 'main',
            imageUrl: creation.firstPhotoUrl,
            caption: creation.firstPhotoCaption,
            names: creation.coupleNames,
          },
        ];

  const activePhoto = gallery[Math.min(photoIdx, gallery.length - 1)];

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
        setRsvpError(data.error || 'Could not submit.');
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
    <div className="pb-20 text-[#F5EFE6]">
      {/* Hero Section */}
      <section className="px-6 pt-12 pb-16 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#D4AF37] mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{creation.coupleNames}</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl font-medium tracking-tight text-[#F5EFE6] text-balance leading-[1.08]">
            {creation.welcomeTitle}
          </h1>

          {creation.fromSignature && (
            <p className="mt-4 font-editorial italic text-xl sm:text-2xl text-[#C8BEB0] max-w-xl mx-auto">
              {creation.fromSignature}
            </p>
          )}

          <div className="mt-10 max-w-2xl mx-auto rounded-lg overflow-hidden border border-[#D4AF37]/30 bg-[#1A1D25] shadow-2xl">
            <ResilientPhoto
              src={creation.firstPhotoUrl}
              alt={creation.welcomeTitle}
              aspectClassName="aspect-[16/10]"
              className="w-full aspect-[16/10] object-cover"
            />
            {creation.firstPhotoCaption && (
              <p className="py-3.5 px-5 font-editorial italic text-lg text-[#D4AF37]">
                {creation.firstPhotoCaption}
              </p>
            )}
          </div>
        </motion.div>
      </section>

      <div className="px-5 max-w-4xl mx-auto space-y-12">
        {/* Live Countdown */}
        <section className="rounded-lg border border-[#D4AF37]/25 bg-[#1A1D25] p-7 sm:p-10 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] mb-6">
            {countdown.arrived
              ? t.countdownArrived
              : creation.counterSubtitle || t.countdownTitleCelebration}
          </p>

          <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto">
            {[
              {val: countdown.days, label: t.counterUnits.days},
              {val: countdown.hours, label: t.counterUnits.hours},
              {val: countdown.minutes, label: t.counterUnits.minutes},
              {val: countdown.seconds, label: t.counterUnits.seconds},
            ].map((item) => (
              <div
                key={item.label}
                className="rounded border border-[#D4AF37]/20 bg-[#111318] py-4 px-2"
              >
                <div className="font-ui text-2xl sm:text-4xl font-semibold tabular-nums text-[#F5EFE6]">
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="mt-1.5 text-[11px] uppercase tracking-[0.16em] text-[#B8AFA2]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Details & Invitation Message */}
        <section className="rounded-lg border border-[#D4AF37]/25 bg-[#1A1D25] p-7 sm:p-10">
          <h2 className="font-editorial text-3xl sm:text-4xl text-center text-[#F5EFE6] mb-8">
            {t.eventDetailsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded border border-[#F5EFE6]/10 bg-[#111318]/70 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37]">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{t.eventDateLabel}</span>
              </div>
              <p className="mt-2 font-editorial text-2xl text-[#F5EFE6] capitalize">
                {formattedDate}
              </p>
            </div>

            <div className="rounded border border-[#F5EFE6]/10 bg-[#111318]/70 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{t.eventTimeLabel}</span>
              </div>
              <p className="mt-2 font-editorial text-2xl text-[#F5EFE6]">
                {creation.eventTimeLabel || '20:30 hrs'}
              </p>
            </div>

            <div className="rounded border border-[#F5EFE6]/10 bg-[#111318]/70 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37]">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{t.eventVenueLabel}</span>
              </div>
              <p className="mt-2 font-editorial text-2xl text-[#F5EFE6]">
                {creation.eventVenue}
              </p>
              {creation.eventAddress && (
                <p className="mt-1 text-xs text-[#B8AFA2]">
                  {creation.eventAddress}
                </p>
              )}
              {safeMapUrl && (
                <a
                  href={safeMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D4AF37] hover:underline"
                >
                  <span>{t.eventOpenMap}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {creation.letterBody && (
            <div className="mt-8 pt-8 border-t border-[#F5EFE6]/10 max-w-prose mx-auto text-center">
              {creation.letterTitle && (
                <p className="font-editorial italic text-2xl text-[#D4AF37] mb-3">
                  {creation.letterTitle}
                </p>
              )}
              <p className="font-editorial text-xl leading-relaxed text-[#E7E0D4] whitespace-pre-line">
                {creation.letterBody}
              </p>
            </div>
          )}

          {creation.eventNote && (
            <p className="mt-6 text-center text-xs tracking-wide text-[#B8AFA2] border-t border-[#F5EFE6]/10 pt-5">
              {creation.eventNote}
            </p>
          )}
        </section>

        {/* YouTube Soundtrack */}
        <section className="rounded-lg border border-[#D4AF37]/25 bg-[#1A1D25] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full border border-[#D4AF37]/40 bg-[#111318] text-[#D4AF37] flex items-center justify-center shrink-0">
                <Music className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-editorial text-2xl text-[#F5EFE6]">
                  {creation.songLabel || t.themes.celebration}
                </h2>
                {creation.songSubtitle && (
                  <p className="text-xs text-[#B8AFA2]">{creation.songSubtitle}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowPlayer((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded border border-[#D4AF37] bg-[#D4AF37] text-[#111318] text-xs font-semibold uppercase tracking-wider hover:bg-[#E2BE48] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showPlayer ? t.cassetteClosePlayer : t.cassettePlay}</span>
            </button>
          </div>

          {showPlayer && (
            <div className="mt-6">
              {youtubeId && (
                <div className="aspect-video w-full overflow-hidden rounded border border-[#D4AF37]/25 bg-black">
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
                <p className="rounded border border-[#F5EFE6]/15 bg-[#111318] px-4 py-3 text-sm text-[#B8AFA2]">
                  {t.cassetteEmptyUrl}
                </p>
              )}
              {isInvalidSong && (
                <div className="flex items-start gap-2.5 rounded border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <p>{t.cassetteInvalidUrl}</p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Moments Gallery */}
        {gallery.length > 0 && (
          <section className="rounded-lg border border-[#D4AF37]/25 bg-[#1A1D25] p-6 sm:p-8 text-center">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F5EFE6] mb-6">
              {t.polaroidSectionLabel}
            </h2>
            <div className="max-w-lg mx-auto overflow-hidden rounded border border-[#D4AF37]/20 bg-[#111318]">
              <ResilientPhoto
                src={activePhoto.imageUrl}
                alt={activePhoto.caption || activePhoto.names}
                aspectClassName="aspect-[4/3]"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="py-3.5 px-4">
                <p className="font-editorial italic text-xl text-[#D4AF37]">
                  {activePhoto.names}
                </p>
                {activePhoto.caption && (
                  <p className="text-xs text-[#B8AFA2] mt-1">{activePhoto.caption}</p>
                )}
              </div>
            </div>
            {gallery.length > 1 && (
              <div className="mt-5 flex items-center justify-center gap-2">
                {gallery.map((item, idx) => (
                  <button
                    key={item.id + idx}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`min-h-[36px] px-3 rounded text-xs font-medium border transition-colors cursor-pointer ${
                      idx === photoIdx
                        ? 'bg-[#D4AF37] text-[#111318] border-[#D4AF37]'
                        : 'bg-[#111318] text-[#B8AFA2] border-[#F5EFE6]/15 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* RSVP & Wishes Wall */}
        {creation.rsvpEnabled && (
          <section className="rounded-lg border border-[#D4AF37]/25 bg-[#1A1D25] p-7 sm:p-10">
            <h2 className="font-editorial text-3xl text-center text-[#F5EFE6] mb-7">
              {t.rsvpTitleCelebration}
            </h2>

            <form
              onSubmit={handleRsvpSubmit}
              className="max-w-xl mx-auto space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#B8AFA2] mb-1.5">
                    {t.rsvpNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    placeholder={t.rsvpNamePlaceholder}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full min-h-[44px] rounded border border-[#F5EFE6]/20 bg-[#111318] px-3.5 text-sm text-[#F5EFE6] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#B8AFA2] mb-1.5">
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
                    className="w-full min-h-[44px] rounded border border-[#F5EFE6]/20 bg-[#111318] px-3.5 text-sm text-[#F5EFE6] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#B8AFA2] mb-1.5">
                  {t.rsvpMessageLabel}
                </label>
                <textarea
                  rows={3}
                  maxLength={280}
                  placeholder={t.rsvpMessagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded border border-[#F5EFE6]/20 bg-[#111318] p-3.5 text-sm text-[#F5EFE6] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>

              {rsvpError && (
                <p role="alert" className="text-xs text-rose-300">
                  {rsvpError}
                </p>
              )}

              {rsvpSuccess && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-4 py-3 text-sm text-[#F5EFE6]"
                >
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{t.rsvpSuccessMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded bg-[#D4AF37] text-[#111318] text-xs font-semibold uppercase tracking-widest hover:bg-[#E2BE48] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? t.rsvpSubmitting : t.rsvpSubmitBtn}</span>
              </button>
            </form>

            {creation.rsvpEntries.length > 0 && (
              <div className="mt-10 pt-7 border-t border-[#F5EFE6]/10 max-w-xl mx-auto">
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
                  {t.rsvpListTitle}
                </h3>
                <div className="space-y-3">
                  {creation.rsvpEntries.slice(0, 12).map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded border border-[#F5EFE6]/10 bg-[#111318]/70 px-4 py-3 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-editorial text-lg text-[#F5EFE6]">
                          {entry.guestName}
                        </span>
                        <span className="text-xs text-[#D4AF37] tabular-nums">
                          {entry.guestCount} {t.rsvpGuestsUnit}
                        </span>
                      </div>
                      {entry.message && (
                        <p className="mt-1 text-xs text-[#C8BEB0]">{entry.message}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
