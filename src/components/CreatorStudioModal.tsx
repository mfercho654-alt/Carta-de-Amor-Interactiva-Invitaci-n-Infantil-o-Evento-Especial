import {
  Check,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import QRCode from 'qrcode';
import type {FormEvent} from 'react';
import {useEffect, useState} from 'react';
import {formatSpecialDate} from '../i18n/translations';
import type {UITranslations} from '../i18n/translations';
import type {
  AuthStatusResponse,
  CreationData,
  CreationTheme,
  SupportedLang,
} from '../types/letter';
import {
  CURATED_SAMPLE_IMAGES,
  extractYouTubeVideoId,
  isSafeImageUrl,
  isSafeMediaUrl,
  isSafeOptionalHttpsUrl,
} from '../types/letter';

export interface AuthSession {
  token: string;
  role: 'admin' | 'item';
  scopeId?: string;
}

interface CreatorStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeLang: SupportedLang;
  currentCreation: CreationData;
  authSession: AuthSession | null;
  onAuthSuccess: (session: AuthSession) => void;
  onLogout: () => void;
  onSelectCreation: (creation: CreationData) => void;
  t: UITranslations;
}

function createBlankDraft(
  lang: SupportedLang,
  theme: CreationTheme = 'love',
): CreationData {
  const suffix = Math.random().toString(36).slice(2, 6);

  if (theme === 'kids') {
    const titles: Record<SupportedLang, string> = {
      es: '¡Fiesta de Cumpleaños!',
      fr: "Fête d'Anniversaire !",
      en: 'Birthday Party Time!',
    };
    return {
      id: `fiesta-${suffix}`,
      theme: 'kids',
      defaultLang: lang,
      welcomeTitle: titles[lang],
      fromSignature: lang === 'en' ? 'Join us for cake and games' : lang === 'fr' ? 'Viens fêter avec nous' : 'Acompáñanos a celebrar',
      honoreeName: 'Leo',
      honoreeAge: '7',
      primaryButtonLabel: lang === 'en' ? 'Open Invitation!' : lang === 'fr' ? "Ouvrir l'invitation !" : '¡Abrir invitación!',
      secondaryButtonLabel: '',
      specialDateISO: '2027-06-15',
      startDateTimeISO: '2027-06-15T16:00',
      coupleNames: 'Fiesta Especial',
      firstPhotoUrl: CURATED_SAMPLE_IMAGES[5].url,
      firstPhotoCaption: lang === 'en' ? 'Ready to celebrate!' : lang === 'fr' ? 'Prêts à fêter !' : '¡Listos para celebrar!',
      songLabel: lang === 'en' ? 'Party Song' : lang === 'fr' ? 'Chanson de la fête' : 'Canción de la fiesta',
      songSubtitle: '',
      songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
      counterSubtitle: '',
      polaroids: [
        {
          id: 'k1',
          imageUrl: CURATED_SAMPLE_IMAGES[5].url,
          caption: '',
          names: 'Fiesta Especial',
        },
      ],
      envelopeHint: '',
      letterTitle: '',
      letterBody: '',
      finalQuestion: '',
      acceptButtonLabel: '',
      acceptConfirmation: '',
      closingLabel: '',
      closingSignature: '',
      closingPhotoUrl: CURATED_SAMPLE_IMAGES[5].url,
      eventVenue: 'Jardín Central',
      eventAddress: 'Av. Principal 100',
      eventMapUrl: '',
      eventTimeLabel: '16:00 – 20:00 hrs',
      eventNote: '',
      rsvpEnabled: true,
      rsvpEntries: [],
      isSample: false,
    };
  }

  if (theme === 'celebration') {
    const titles: Record<SupportedLang, string> = {
      es: 'Noche de Celebración',
      fr: 'Soirée de Célébration',
      en: 'Evening Celebration',
    };
    return {
      id: `evento-${suffix}`,
      theme: 'celebration',
      defaultLang: lang,
      welcomeTitle: titles[lang],
      fromSignature: lang === 'en' ? 'Join us for a special toast' : lang === 'fr' ? 'Rejoignez-nous pour trinquer' : 'Acompáñanos a brindar',
      honoreeName: '',
      honoreeAge: '',
      primaryButtonLabel: lang === 'en' ? 'View Invitation' : lang === 'fr' ? "Voir l'invitation" : 'Ver invitación',
      secondaryButtonLabel: '',
      specialDateISO: '2027-07-20',
      startDateTimeISO: '2027-07-20T20:00',
      coupleNames: 'Celebración Especial',
      firstPhotoUrl: CURATED_SAMPLE_IMAGES[6].url,
      firstPhotoCaption: '',
      songLabel: lang === 'en' ? 'Soundtrack' : lang === 'fr' ? 'Bande-son' : 'Música del evento',
      songSubtitle: '',
      songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
      counterSubtitle: '',
      polaroids: [
        {
          id: 'c1',
          imageUrl: CURATED_SAMPLE_IMAGES[6].url,
          caption: '',
          names: 'Celebración Especial',
        },
      ],
      envelopeHint: '',
      letterTitle: lang === 'en' ? 'Dear guests,' : lang === 'fr' ? 'Chers invités,' : 'Queridos invitados,',
      letterBody: '',
      finalQuestion: '',
      acceptButtonLabel: '',
      acceptConfirmation: '',
      closingLabel: '',
      closingSignature: '',
      closingPhotoUrl: CURATED_SAMPLE_IMAGES[6].url,
      eventVenue: 'Salón Mirador',
      eventAddress: 'Paseo Central 250',
      eventMapUrl: '',
      eventTimeLabel: '20:00 hrs',
      eventNote: '',
      rsvpEnabled: true,
      rsvpEntries: [],
      isSample: false,
    };
  }

  return {
    id: `carta-${suffix}`,
    theme: 'love',
    defaultLang: lang,
    welcomeTitle: lang === 'en' ? 'For the love of my life' : lang === 'fr' ? "Pour l'amour de ma vie" : 'Para el amor de mi vida',
    fromSignature: lang === 'en' ? 'with love' : lang === 'fr' ? 'avec amour' : 'con amor',
    honoreeName: '',
    honoreeAge: '',
    primaryButtonLabel: lang === 'en' ? 'I love you ♥' : lang === 'fr' ? "Je t'aime ♥" : 'Te amo ♥',
    secondaryButtonLabel: lang === 'fr' ? 'Non' : 'No',
    specialDateISO: '2025-11-12',
    startDateTimeISO: '2025-11-12T18:00',
    coupleNames: 'Tú & Yo',
    firstPhotoUrl: CURATED_SAMPLE_IMAGES[0].url,
    firstPhotoCaption: lang === 'en' ? 'Our first memory' : lang === 'fr' ? 'Notre premier souvenir' : 'Nuestro primer recuerdo',
    songLabel: lang === 'en' ? 'Our song' : lang === 'fr' ? 'Notre chanson' : 'Nuestra canción',
    songSubtitle: '',
    songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
    counterSubtitle: '',
    polaroids: [
      {
        id: 'p1',
        imageUrl: CURATED_SAMPLE_IMAGES[1].url,
        caption: '',
        names: 'Tú & Yo',
      },
    ],
    envelopeHint: lang === 'en' ? 'There is something inside for you' : lang === 'fr' ? 'Il y a quelque chose pour toi' : 'Hay algo dentro para ti',
    letterTitle: lang === 'en' ? 'My love,' : lang === 'fr' ? 'Mon amour,' : 'Mi amor,',
    letterBody:
      lang === 'en'
        ? 'Thank you for every shared moment and every memory ahead.'
        : lang === 'fr'
          ? 'Merci pour chaque instant partagé et pour tous ceux à venir.'
          : 'Gracias por cada momento compartido y por todos los capítulos que nos esperan.',
    finalQuestion: lang === 'en' ? 'Keep writing our story?' : lang === 'fr' ? 'Continuer notre histoire ?' : '¿Seguimos escribiendo nuestra historia?',
    acceptButtonLabel: lang === 'en' ? 'Yes ♥' : lang === 'fr' ? 'Oui ♥' : 'Sí, quiero ♥',
    acceptConfirmation: lang === 'en' ? 'Always together.' : lang === 'fr' ? 'Toujours ensemble.' : 'Siempre contigo.',
    closingLabel: lang === 'en' ? 'MADE WITH LOVE' : lang === 'fr' ? 'FAIT AVEC AMOUR' : 'HECHO CON AMOR',
    closingSignature: lang === 'en' ? 'YOURS' : lang === 'fr' ? 'À TOI' : 'TUYO',
    closingPhotoUrl: CURATED_SAMPLE_IMAGES[4].url,
    eventVenue: '',
    eventAddress: '',
    eventMapUrl: '',
    eventTimeLabel: '',
    eventNote: '',
    rsvpEnabled: false,
    rsvpEntries: [],
    isSample: false,
  };
}

export function CreatorStudioModal({
  isOpen,
  onClose,
  activeLang,
  currentCreation,
  authSession,
  onAuthSuccess,
  onLogout,
  onSelectCreation,
  t,
}: CreatorStudioModalProps) {
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [authTab, setAuthTab] = useState<'admin' | 'item'>('admin');
  const [itemSlugInput, setItemSlugInput] = useState(currentCreation.id);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [savedList, setSavedList] = useState<CreationData[]>([]);
  const [draft, setDraft] = useState<CreationData>(currentCreation);
  const [isNewMode, setIsNewMode] = useState(false);
  const [newEditPassword, setNewEditPassword] = useState('');
  const [clearEditPassword, setClearEditPassword] = useState(false);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState('');

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setAuthError('');
    setSaveError('');
    setSaveSuccess('');
    setNewEditPassword('');
    setClearEditPassword(false);
    setItemSlugInput(currentCreation.id);

    if (authSession?.role === 'item' && authSession.scopeId) {
      // Fetch scoped item
      fetch(`/api/creations/${authSession.scopeId}`)
        .then((res) => res.json())
        .then((data: {creation?: CreationData}) => {
          if (data.creation) {
            setDraft(data.creation);
            setSavedList([data.creation]);
          }
        })
        .catch(() => {});
    } else {
      setDraft(currentCreation);
    }
    setIsNewMode(false);

    fetch('/api/auth/status')
      .then((res) => res.json())
      .then((data: AuthStatusResponse) => setAuthStatus(data))
      .catch(() => setAuthStatus({configured: true, mode: 'env'}));
  }, [isOpen, currentCreation, authSession]);

  // Fetch all creations when signed in as admin
  useEffect(() => {
    if (!isOpen || !authSession || authSession.role !== 'admin') return;
    fetch('/api/creations', {
      headers: {
        Authorization: `Bearer ${authSession.token}`,
      },
    })
      .then(async (res) => {
        if (res.status === 401) {
          onLogout();
          return;
        }
        if (res.ok) {
          const data = (await res.json()) as {creations: CreationData[]};
          setSavedList(data.creations || []);
        }
      })
      .catch(() => {});
  }, [isOpen, authSession, onLogout]);

  const shareableUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?id=${encodeURIComponent(draft.id)}`
      : '';

  useEffect(() => {
    if (!isOpen || !authSession || !draft.id) return;
    QRCode.toDataURL(shareableUrl, {
      width: 640,
      margin: 2,
      color: {
        dark: '#2B211E',
        light: '#FAF8F3',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [isOpen, authSession, shareableUrl, draft.id]);

  if (!isOpen) {
    return null;
  }

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      if (authTab === 'item') {
        const slug = itemSlugInput.trim().toLowerCase();
        const res = await fetch(`/api/creations/${encodeURIComponent(slug)}/auth`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({password}),
        });
        const data = (await res.json()) as {
          token?: string;
          scopeId?: string;
          creation?: CreationData;
          error?: string;
        };
        if (!res.ok || !data.token || !data.creation) {
          setAuthError(data.error || 'Invalid credentials for this creation.');
          setAuthLoading(false);
          return;
        }
        setPassword('');
        setDraft(data.creation);
        setSavedList([data.creation]);
        onAuthSuccess({
          token: data.token,
          role: 'item',
          scopeId: data.scopeId,
        });
        setAuthLoading(false);
        return;
      }

      if (authStatus?.mode === 'unclaimed') {
        if (password.length < 8) {
          setAuthError('Minimum 8 characters required.');
          setAuthLoading(false);
          return;
        }
        if (password !== confirmPassword) {
          setAuthError('Passwords do not match.');
          setAuthLoading(false);
          return;
        }
        const res = await fetch('/api/auth/setup', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({password}),
        });
        const data = (await res.json()) as {token?: string; error?: string};
        if (!res.ok || !data.token) {
          setAuthError(data.error || 'Could not configure password.');
          setAuthLoading(false);
          return;
        }
        setPassword('');
        setConfirmPassword('');
        onAuthSuccess({token: data.token, role: 'admin'});
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({password}),
        });
        const data = (await res.json()) as {token?: string; error?: string};
        if (!res.ok || !data.token) {
          setAuthError(data.error || 'Invalid credentials.');
          setAuthLoading(false);
          return;
        }
        setPassword('');
        onAuthSuccess({token: data.token, role: 'admin'});
      }
    } catch {
      setAuthError('Connection error.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleStartNew = (themeChoice: CreationTheme = draft.theme) => {
    setSaveError('');
    setSaveSuccess('');
    setNewEditPassword('');
    setClearEditPassword(false);
    setDraft(createBlankDraft(activeLang, themeChoice));
    setIsNewMode(true);
  };

  const handlePickExisting = (item: CreationData) => {
    setSaveError('');
    setSaveSuccess('');
    setNewEditPassword('');
    setClearEditPassword(false);
    setDraft(item);
    setIsNewMode(false);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!authSession) return;
    setSaveError('');
    setSaveSuccess('');

    const slug = draft.id.trim().toLowerCase();
    if (!/^[a-z0-9-]{3,64}$/.test(slug)) {
      setSaveError(
        'ID/Slug: usa entre 3 y 64 letras minúsculas, números o guiones.',
      );
      return;
    }
    if (!isSafeImageUrl(draft.firstPhotoUrl)) {
      setSaveError('La foto principal debe usar una URL https:// válida.');
      return;
    }
    if (draft.theme === 'love' && !isSafeImageUrl(draft.closingPhotoUrl)) {
      setSaveError('La foto de cierre debe usar una URL https:// válida.');
      return;
    }
    if (!isSafeMediaUrl(draft.songUrl)) {
      setSaveError(t.creatorSongUrlInvalid);
      return;
    }
    if (!isSafeOptionalHttpsUrl(draft.eventMapUrl)) {
      setSaveError('El enlace del mapa debe usar https:// válido.');
      return;
    }
    for (const p of draft.polaroids) {
      if (!isSafeImageUrl(p.imageUrl)) {
        setSaveError('Todas las fotos deben usar URLs https:// válidas.');
        return;
      }
    }
    if (newEditPassword && newEditPassword.length < 6) {
      setSaveError('La clave individual de edición requiere mínimo 6 caracteres.');
      return;
    }

    setSaving(true);
    try {
      const endpoint = isNewMode ? '/api/creations' : `/api/creations/${slug}`;
      const method = isNewMode ? 'POST' : 'PUT';
      const payload = {
        ...draft,
        id: slug,
        ...(newEditPassword ? {newEditPassword} : {}),
        ...(clearEditPassword ? {clearEditPassword: true} : {}),
      };

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.token}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        onLogout();
        return;
      }
      const data = (await res.json()) as {
        creation?: CreationData;
        error?: string;
      };
      if (!res.ok || !data.creation) {
        setSaveError(data.error || 'Error saving creation.');
        setSaving(false);
        return;
      }
      const saved = data.creation;
      setDraft(saved);
      setIsNewMode(false);
      setNewEditPassword('');
      setClearEditPassword(false);
      setSaveSuccess(t.creatorSavedMsg);
      onSelectCreation(saved);

      setSavedList((prev) => {
        const filtered = prev.filter((item) => item.id !== saved.id);
        return [saved, ...filtered];
      });
    } catch {
      setSaveError('Network error while saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!authSession || authSession.role !== 'admin' || draft.isSample || isNewMode) {
      return;
    }
    setSaveError('');
    try {
      const res = await fetch(`/api/creations/${draft.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authSession.token}`,
        },
      });
      if (res.ok) {
        const remaining = savedList.filter((item) => item.id !== draft.id);
        setSavedList(remaining);
        if (remaining.length > 0) {
          setDraft(remaining[0]);
          onSelectCreation(remaining[0]);
        }
      }
    } catch {
      setSaveError('Could not delete creation.');
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // noop
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `fergo-studio-${draft.id}.png`;
    link.click();
  };

  const updatePolaroid = (
    idx: number,
    patch: Partial<CreationData['polaroids'][number]>,
  ) => {
    setDraft((prev) => ({
      ...prev,
      polaroids: prev.polaroids.map((item, i) =>
        i === idx ? {...item, ...patch} : item,
      ),
    }));
  };

  const addPolaroid = () => {
    if (draft.polaroids.length >= 8) return;
    const preset =
      CURATED_SAMPLE_IMAGES[
        (draft.polaroids.length + 1) % CURATED_SAMPLE_IMAGES.length
      ];
    setDraft((prev) => ({
      ...prev,
      polaroids: [
        ...prev.polaroids,
        {
          id: `p-${Date.now()}`,
          imageUrl: preset.url,
          caption: '',
          names: prev.coupleNames,
        },
      ],
    }));
  };

  const removePolaroid = (idx: number) => {
    if (draft.polaroids.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      polaroids: prev.polaroids.filter((_, i) => i !== idx),
    }));
  };

  const isAdmin = authSession?.role === 'admin';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B211E]/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.creatorStudioTitle}
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-lg border border-[#2B211E]/20 bg-[#F4F1EA] text-[#2B211E] shadow-2xl">
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#2B211E]/12 bg-[#FAF8F3]/95 backdrop-blur-sm px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#7A2E2E]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-semibold text-[#2B211E]">
              {authSession
                ? t.creatorStudioTitle
                : authTab === 'admin' && authStatus?.mode === 'unclaimed'
                  ? t.creatorSetupTitle
                  : t.creatorAuthTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {authSession && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded border border-[#2B211E]/15 text-xs font-medium text-[#6C5A53] hover:text-[#2B211E] cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.creatorLogoutBtn}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.creatorCloseModal}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded border border-[#2B211E]/15 bg-[#F4F1EA] text-[#2B211E] hover:border-[#7A2E2E] hover:text-[#7A2E2E] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!authSession ? (
          <div className="max-w-md mx-auto px-6 py-10 space-y-6">
            {/* Switch between Admin Access and Individual Creation Key */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#EAE3D5] border border-[#2B211E]/12">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('admin');
                  setAuthError('');
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  authTab === 'admin'
                    ? 'bg-[#FAF8F3] text-[#2B211E] shadow-xs'
                    : 'text-[#6C5A53] hover:text-[#2B211E]'
                }`}
              >
                {t.creatorAuthAdminTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('item');
                  setAuthError('');
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  authTab === 'item'
                    ? 'bg-[#FAF8F3] text-[#2B211E] shadow-xs'
                    : 'text-[#6C5A53] hover:text-[#2B211E]'
                }`}
              >
                {t.creatorAuthItemTab}
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <p className="text-sm leading-relaxed text-[#6C5A53]">
                {authTab === 'item'
                  ? t.creatorItemLoginDesc
                  : authStatus?.mode === 'unclaimed'
                    ? t.creatorSetupDesc
                    : t.creatorLoginDesc}
              </p>

              {authTab === 'item' && (
                <div>
                  <label
                    htmlFor="item-slug-input"
                    className="block text-xs font-medium uppercase tracking-wider text-[#6C5A53] mb-1.5"
                  >
                    {t.creatorSlugLabel}
                  </label>
                  <input
                    id="item-slug-input"
                    type="text"
                    required
                    value={itemSlugInput}
                    onChange={(e) => setItemSlugInput(e.target.value)}
                    placeholder="greg-cris"
                    className="w-full min-h-[44px] rounded border border-[#2B211E]/25 bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#2B211E] focus:outline-none focus:ring-2 focus:ring-[#7A2E2E]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="creator-password"
                  className="block text-xs font-medium uppercase tracking-wider text-[#6C5A53] mb-1.5"
                >
                  {t.creatorPasswordLabel}
                </label>
                <input
                  id="creator-password"
                  type="password"
                  required
                  autoComplete={
                    authTab === 'admin' && authStatus?.mode === 'unclaimed'
                      ? 'new-password'
                      : 'current-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[44px] rounded border border-[#2B211E]/25 bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#2B211E] focus:outline-none focus:ring-2 focus:ring-[#7A2E2E]"
                />
              </div>

              {authTab === 'admin' && authStatus?.mode === 'unclaimed' && (
                <div>
                  <label
                    htmlFor="creator-password-confirm"
                    className="block text-xs font-medium uppercase tracking-wider text-[#6C5A53] mb-1.5"
                  >
                    {t.creatorConfirmPasswordLabel}
                  </label>
                  <input
                    id="creator-password-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full min-h-[44px] rounded border border-[#2B211E]/25 bg-[#FAF8F3] px-3.5 py-2 text-sm text-[#2B211E] focus:outline-none focus:ring-2 focus:ring-[#7A2E2E]"
                  />
                </div>
              )}

              {authError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#7A2E2E] bg-[#7A2E2E]/10 border border-[#7A2E2E]/25 rounded px-3 py-2"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full min-h-[46px] rounded-md bg-[#7A2E2E] text-[#FAF8F3] text-sm font-medium tracking-wide hover:bg-[#652424] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {authLoading
                  ? '...'
                  : authTab === 'item'
                    ? t.creatorUnlockItemBtn
                    : authStatus?.mode === 'unclaimed'
                      ? t.creatorSetPasswordBtn
                      : t.creatorUnlockBtn}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Studio */
          <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
            <form onSubmit={handleSave} className="lg:col-span-7 space-y-6">
              {/* Saved Creations Selector (Admin sees all + New; Item owner sees scoped card) */}
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#2B211E]/12">
                {savedList.map((item) => {
                  const selected = !isNewMode && item.id === draft.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePickExisting(item)}
                      className={`min-h-[36px] px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selected
                          ? 'bg-[#2B211E] text-[#FAF8F3] border-[#2B211E]'
                          : 'bg-[#FAF8F3] text-[#2B211E] border-[#2B211E]/20 hover:border-[#7A2E2E]'
                      }`}
                    >
                      {item.coupleNames} ({item.id})
                    </button>
                  );
                })}

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleStartNew(draft.theme)}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded border border-[#7A2E2E]/40 bg-[#FAF8F3] text-xs font-medium text-[#7A2E2E] hover:bg-[#7A2E2E] hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.creatorNewLetterBtn}</span>
                  </button>
                )}
              </div>

              {/* Core Metadata: Slug, Theme, Default Language */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Slug URL (id)
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isNewMode}
                    value={draft.id}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        id: e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9-]/g, '-'),
                      }))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Ocasión / Tema
                  </label>
                  <select
                    value={draft.theme}
                    onChange={(e) => {
                      const nextTheme = e.target.value as CreationTheme;
                      if (isNewMode) {
                        const fresh = createBlankDraft(draft.defaultLang, nextTheme);
                        setDraft({...fresh, id: draft.id});
                      } else {
                        setDraft((prev) => ({
                          ...prev,
                          theme: nextTheme,
                          rsvpEnabled: nextTheme !== 'love' ? true : prev.rsvpEnabled,
                        }));
                      }
                    }}
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  >
                    <option value="love">{t.themes.love}</option>
                    <option value="kids">{t.themes.kids}</option>
                    <option value="celebration">{t.themes.celebration}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Idioma / Language
                  </label>
                  <select
                    value={draft.defaultLang}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        defaultLang: e.target.value as SupportedLang,
                      }))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  >
                    <option value="es">Español (ES)</option>
                    <option value="fr">Français (FR)</option>
                    <option value="en">English (EN)</option>
                  </select>
                </div>
              </div>

              {/* Headline, Subtitle, Host/Couple Names */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Título principal
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.welcomeTitle}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, welcomeTitle: e.target.value}))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Subtítulo / Firma inicial
                  </label>
                  <input
                    type="text"
                    value={draft.fromSignature}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, fromSignature: e.target.value}))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Nombres / Anfitriones
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.coupleNames}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, coupleNames: e.target.value}))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Botón principal
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.primaryButtonLabel}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        primaryButtonLabel: e.target.value,
                      }))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
              </div>

              {/* Kids/Celebration Honoree Fields */}
              {draft.theme !== 'love' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Nombre del festejado/a
                    </label>
                    <input
                      type="text"
                      value={draft.honoreeName}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, honoreeName: e.target.value}))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Edad que cumple (opcional)
                    </label>
                    <input
                      type="text"
                      value={draft.honoreeAge}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, honoreeAge: e.target.value}))
                      }
                      placeholder="7"
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Dates & Countdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Fecha especial / evento
                  </label>
                  <input
                    type="date"
                    required
                    value={draft.specialDateISO}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, specialDateISO: e.target.value}))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    {draft.theme === 'love' ? 'Inicio contador' : 'Fecha y hora objetivo'}
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={draft.startDateTimeISO.slice(0, 16)}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        startDateTimeISO: e.target.value,
                      }))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    Subtítulo contador
                  </label>
                  <input
                    type="text"
                    value={draft.counterSubtitle}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, counterSubtitle: e.target.value}))
                    }
                    className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                  />
                </div>
              </div>

              {/* Event Location / RSVP Details (Kids & Celebration) */}
              {draft.theme !== 'love' && (
                <div className="space-y-3 pt-2 border-t border-[#2B211E]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                    Lugar, Horario & RSVP
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Lugar / Salón
                      </label>
                      <input
                        type="text"
                        value={draft.eventVenue}
                        onChange={(e) =>
                          setDraft((prev) => ({...prev, eventVenue: e.target.value}))
                        }
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Horario mostrado
                      </label>
                      <input
                        type="text"
                        value={draft.eventTimeLabel}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            eventTimeLabel: e.target.value,
                          }))
                        }
                        placeholder="16:00 – 20:00 hrs"
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Dirección
                      </label>
                      <input
                        type="text"
                        value={draft.eventAddress}
                        onChange={(e) =>
                          setDraft((prev) => ({...prev, eventAddress: e.target.value}))
                        }
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Enlace de mapa (https://)
                      </label>
                      <input
                        type="text"
                        value={draft.eventMapUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({...prev, eventMapUrl: e.target.value}))
                        }
                        placeholder="https://maps.google.com/?q=..."
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Nota para papás / invitados / dress code
                    </label>
                    <input
                      type="text"
                      value={draft.eventNote}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, eventNote: e.target.value}))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2B211E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draft.rsvpEnabled}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, rsvpEnabled: e.target.checked}))
                      }
                      className="rounded border-[#2B211E]/30 text-[#7A2E2E]"
                    />
                    <span>Habilitar formulario de confirmación (RSVP) y mensajes</span>
                  </label>
                </div>
              )}

              {/* Main Photo */}
              <div className="space-y-3 pt-2 border-t border-[#2B211E]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                  Fotografía Principal
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      URL de imagen (https://)
                    </label>
                    <input
                      type="text"
                      required
                      value={draft.firstPhotoUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, firstPhotoUrl: e.target.value}))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                    <select
                      aria-label="Elegir foto preestablecida"
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          setDraft((prev) => ({
                            ...prev,
                            firstPhotoUrl: e.target.value,
                          }));
                        }
                      }}
                      className="mt-1.5 w-full min-h-[34px] rounded border border-[#2B211E]/15 bg-[#F4F1EA] px-2 text-xs text-[#6C5A53]"
                    >
                      <option value="">Usar foto editorial preestablecida...</option>
                      {CURATED_SAMPLE_IMAGES.map((img) => (
                        <option key={img.url} value={img.url}>
                          {img.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Pie de foto
                    </label>
                    <input
                      type="text"
                      value={draft.firstPhotoCaption}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          firstPhotoCaption: e.target.value,
                        }))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* YouTube Music / Video */}
              <div className="space-y-3 pt-2 border-t border-[#2B211E]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                  Música / Video de YouTube
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Título de sección
                    </label>
                    <input
                      type="text"
                      value={draft.songLabel}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, songLabel: e.target.value}))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      Canción / Artista
                    </label>
                    <input
                      type="text"
                      value={draft.songSubtitle}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, songSubtitle: e.target.value}))
                      }
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                      YouTube URL o ID (11 chars)
                    </label>
                    <input
                      type="text"
                      value={draft.songUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({...prev, songUrl: e.target.value}))
                      }
                      placeholder="https://www.youtube.com/watch?v=... o ID"
                      className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                    />
                    {draft.songUrl.trim() !== '' &&
                      !extractYouTubeVideoId(draft.songUrl) && (
                        <p className="mt-1 text-[11px] text-[#7A2E2E]">
                          {t.creatorSongUrlInvalid}
                        </p>
                      )}
                  </div>
                </div>
              </div>

              {/* Gallery / Polaroids */}
              <div className="space-y-3 pt-2 border-t border-[#2B211E]/10">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                    Galería de Fotos ({draft.polaroids.length}/8)
                  </p>
                  <button
                    type="button"
                    onClick={addPolaroid}
                    disabled={draft.polaroids.length >= 8}
                    className="inline-flex items-center gap-1 min-h-[34px] px-3 rounded border border-[#2B211E]/20 bg-[#FAF8F3] text-xs font-medium hover:border-[#7A2E2E] disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Agregar foto</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.polaroids.map((item, idx) => (
                    <div
                      key={item.id + idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end rounded border border-[#2B211E]/12 bg-[#FAF8F3] p-3"
                    >
                      <div className="sm:col-span-5">
                        <label className="block text-[11px] text-[#6C5A53] mb-1">
                          URL Foto (https://)
                        </label>
                        <input
                          type="text"
                          required
                          value={item.imageUrl}
                          onChange={(e) =>
                            updatePolaroid(idx, {imageUrl: e.target.value})
                          }
                          className="w-full min-h-[36px] rounded border border-[#2B211E]/20 bg-[#F4F1EA] px-2.5 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] text-[#6C5A53] mb-1">
                          Título / Nombres
                        </label>
                        <input
                          type="text"
                          required
                          value={item.names}
                          onChange={(e) =>
                            updatePolaroid(idx, {names: e.target.value})
                          }
                          className="w-full min-h-[36px] rounded border border-[#2B211E]/20 bg-[#F4F1EA] px-2.5 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] text-[#6C5A53] mb-1">
                          Nota
                        </label>
                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) =>
                            updatePolaroid(idx, {caption: e.target.value})
                          }
                          className="w-full min-h-[36px] rounded border border-[#2B211E]/20 bg-[#F4F1EA] px-2.5 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => removePolaroid(idx)}
                          disabled={draft.polaroids.length <= 1}
                          aria-label="Remove"
                          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded border border-[#2B211E]/15 text-[#6C5A53] hover:text-[#7A2E2E] disabled:opacity-30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Letter / Message Block */}
              <div className="space-y-4 pt-2 border-t border-[#2B211E]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                  {draft.theme === 'love'
                    ? 'Sobre, Carta y Cierre'
                    : 'Mensaje de invitación'}
                </p>

                {draft.theme === 'love' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Mensaje sobre cerrado
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.envelopeHint}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            envelopeHint: e.target.value,
                          }))
                        }
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Saludo de la carta
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.letterTitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            letterTitle: e.target.value,
                          }))
                        }
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                    {draft.theme === 'love'
                      ? 'Texto de la carta (doble salto para párrafos)'
                      : 'Mensaje adicional (opcional)'}
                  </label>
                  <textarea
                    rows={4}
                    required={draft.theme === 'love'}
                    value={draft.letterBody}
                    onChange={(e) =>
                      setDraft((prev) => ({...prev, letterBody: e.target.value}))
                    }
                    className="w-full rounded border border-[#2B211E]/20 bg-[#FAF8F3] p-3 text-sm leading-relaxed"
                  />
                </div>

                {draft.theme === 'love' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                          Pregunta final interactiva
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.finalQuestion}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              finalQuestion: e.target.value,
                            }))
                          }
                          className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                          Botón de respuesta
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.acceptButtonLabel}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              acceptButtonLabel: e.target.value,
                            }))
                          }
                          className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                        Confirmación romántica
                      </label>
                      <input
                        type="text"
                        required
                        value={draft.acceptConfirmation}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            acceptConfirmation: e.target.value,
                          }))
                        }
                        className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                          Etiqueta cierre
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.closingLabel}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              closingLabel: e.target.value,
                            }))
                          }
                          className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                          Firma final
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.closingSignature}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              closingSignature: e.target.value,
                            }))
                          }
                          className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#6C5A53] mb-1">
                          Foto cierre (https://)
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.closingPhotoUrl}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              closingPhotoUrl: e.target.value,
                            }))
                          }
                          className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#FAF8F3] px-3 text-sm"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Isolated Individual Edit Password Block */}
              <div className="space-y-3 pt-2 border-t border-[#2B211E]/10 rounded-md bg-[#FAF8F3] p-4 border">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7A2E2E]">
                  <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.creatorEditPasswordTitle}</span>
                </div>
                <p className="text-xs text-[#6C5A53]">
                  {t.creatorEditPasswordHint}
                </p>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={newEditPassword}
                  onChange={(e) => {
                    setNewEditPassword(e.target.value);
                    setClearEditPassword(false);
                  }}
                  placeholder={
                    draft.hasEditPassword
                      ? '•••••••• (ya configurada; escribe para cambiar)'
                      : 'Mín. 6 caracteres'
                  }
                  className="w-full min-h-[40px] rounded border border-[#2B211E]/20 bg-[#F4F1EA] px-3 text-sm"
                />
                {isAdmin && draft.hasEditPassword && (
                  <label className="inline-flex items-center gap-2 text-xs text-[#6C5A53] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={clearEditPassword}
                      onChange={(e) => {
                        setClearEditPassword(e.target.checked);
                        if (e.target.checked) setNewEditPassword('');
                      }}
                    />
                    <span>{t.creatorClearPasswordBtn}</span>
                  </label>
                )}
              </div>

              {saveError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#7A2E2E] bg-[#7A2E2E]/10 border border-[#7A2E2E]/25 rounded px-3.5 py-2.5"
                >
                  {saveError}
                </p>
              )}

              {saveSuccess && (
                <p
                  role="status"
                  className="text-xs font-medium text-[#2B211E] bg-[#EAE3D5] border border-[#2B211E]/20 rounded px-3.5 py-2.5"
                >
                  {saveSuccess}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[46px] px-7 py-2.5 rounded-md bg-[#7A2E2E] text-[#FAF8F3] text-sm font-medium hover:bg-[#652424] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {saving ? t.creatorSaving : t.creatorSaveBtn}
                </button>

                {isAdmin && !isNewMode && !draft.isSample && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded border border-[#7A2E2E]/30 text-xs font-medium text-[#7A2E2E] hover:bg-[#7A2E2E]/10 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.creatorDeleteBtn}</span>
                  </button>
                )}
              </div>
            </form>

            {/* Right Column: Printable QR Card & Share Link */}
            <aside className="lg:col-span-5 space-y-5">
              <div
                id="qr-printable-card"
                className="rounded-lg border border-[#2B211E]/18 bg-[#FAF8F3] p-6 sm:p-8 text-center shadow-sm"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A2E2E] font-medium">
                  FerGo Studio QR · {t.themes[draft.theme]}
                </p>
                <h3 className="mt-2 font-editorial italic text-3xl text-[#2B211E]">
                  {draft.coupleNames}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#6C5A53]">
                  {formatSpecialDate(draft.specialDateISO, draft.defaultLang)}
                </p>

                <div className="my-6 inline-block p-3 rounded border border-[#2B211E]/12 bg-[#FAF8F3]">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR Code for ${draft.coupleNames}`}
                      className="w-48 h-48 sm:w-52 sm:h-52 mx-auto"
                    />
                  ) : (
                    <div className="w-48 h-48 bg-[#EAE3D5] flex items-center justify-center text-xs text-[#6C5A53]">
                      QR
                    </div>
                  )}
                </div>

                <p className="font-editorial italic text-xl text-[#2B211E]">
                  {t.creatorQrHeading}
                </p>
                <p className="mt-1 text-xs text-[#6C5A53]">
                  {t.creatorQrSubtext}
                </p>
              </div>

              <div className="rounded-lg border border-[#2B211E]/12 bg-[#FAF8F3] p-4 space-y-3">
                <p className="text-xs font-mono text-[#6C5A53] break-all select-all">
                  {shareableUrl}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded border border-[#2B211E]/20 bg-[#F4F1EA] text-xs font-medium text-[#2B211E] hover:border-[#7A2E2E] cursor-pointer whitespace-nowrap"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#7A2E2E]" />
                        <span>{t.creatorCopiedMsg}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.creatorCopyLinkBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadQr}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded bg-[#2B211E] text-[#FAF8F3] text-xs font-medium hover:bg-[#3F312D] cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.creatorDownloadQrBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded border border-[#2B211E]/20 bg-[#F4F1EA] text-xs font-medium text-[#2B211E] hover:border-[#7A2E2E] cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{t.creatorPrintQrBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectCreation(draft);
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-3.5 py-2 rounded border border-[#7A2E2E]/35 bg-[#FAF8F3] text-xs font-medium text-[#7A2E2E] hover:bg-[#7A2E2E] hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.creatorViewLetterBtn}</span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
