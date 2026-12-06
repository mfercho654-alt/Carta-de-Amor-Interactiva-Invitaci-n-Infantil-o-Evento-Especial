export type SupportedLang = 'es' | 'fr' | 'en';
export type CreationTheme = 'love' | 'kids' | 'celebration';

export interface PolaroidItem {
  id: string;
  imageUrl: string;
  caption: string;
  names: string;
}

export interface RsvpEntry {
  id: string;
  guestName: string;
  guestCount: number;
  message: string;
  createdAt: string;
}

export interface CreationData {
  id: string;
  theme: CreationTheme;
  defaultLang: SupportedLang;
  welcomeTitle: string;
  fromSignature: string;
  honoreeName: string;
  honoreeAge: string;
  primaryButtonLabel: string;
  secondaryButtonLabel: string;
  specialDateISO: string;
  startDateTimeISO: string;
  coupleNames: string;
  firstPhotoUrl: string;
  firstPhotoCaption: string;
  songLabel: string;
  songSubtitle: string;
  songUrl: string;
  counterSubtitle: string;
  polaroids: PolaroidItem[];
  envelopeHint: string;
  letterTitle: string;
  letterBody: string;
  finalQuestion: string;
  acceptButtonLabel: string;
  acceptConfirmation: string;
  closingLabel: string;
  closingSignature: string;
  closingPhotoUrl: string;
  eventVenue: string;
  eventAddress: string;
  eventMapUrl: string;
  eventTimeLabel: string;
  eventNote: string;
  rsvpEnabled: boolean;
  rsvpEntries: RsvpEntry[];
  hasEditPassword?: boolean;
  isSample?: boolean;
  updatedAt?: string;
}

export interface AuthStatusResponse {
  configured: boolean;
  mode: 'env' | 'claimed' | 'unclaimed';
  hasClientCodes?: boolean;
}

const LOCAL_ASSET_REGEX = /^\/src\/assets\/images\/[a-zA-Z0-9_-]+\.jpg$/;
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.length > 1000) {
    return false;
  }
  if (LOCAL_ASSET_REGEX.test(trimmed)) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeOptionalHttpsUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) {
    return true;
  }
  if (trimmed.length > 1000) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function extractYouTubeVideoId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed || trimmed.length > 1000) {
    return null;
  }
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    let candidate: string | null = null;
    if (host === 'youtu.be' || host === 'www.youtu.be') {
      candidate = parsed.pathname.replace(/^\/+/, '').split('/')[0] || null;
    } else if (
      host === 'www.youtube.com' ||
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com'
    ) {
      if (parsed.pathname === '/watch') {
        candidate = parsed.searchParams.get('v');
      } else if (parsed.pathname.startsWith('/shorts/')) {
        candidate = parsed.pathname.split('/')[2] || null;
      } else if (parsed.pathname.startsWith('/embed/')) {
        candidate = parsed.pathname.split('/')[2] || null;
      }
    }
    if (candidate && YOUTUBE_ID_REGEX.test(candidate)) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

export function isSafeMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed === '') {
    return true;
  }
  return extractYouTubeVideoId(trimmed) !== null;
}

export const CURATED_SAMPLE_IMAGES = [
  {
    label: 'Paseo en noviembre (Amor)',
    url: '/src/assets/images/first_photo_together_1796527477108.jpg',
  },
  {
    label: 'Café de domingo (Amor)',
    url: '/src/assets/images/polaroid_cafe_morning_1796527477186.jpg',
  },
  {
    label: 'Atardecer en la costa (Amor)',
    url: '/src/assets/images/polaroid_coastal_sunset_1796527478229.jpg',
  },
  {
    label: 'Bajo la lluvia (Amor)',
    url: '/src/assets/images/polaroid_evening_walk_1796527478042.jpg',
  },
  {
    label: 'Manos y carta sellada (Amor)',
    url: '/src/assets/images/closing_hands_letter_1796527478486.jpg',
  },
  {
    label: 'Fiesta infantil en jardín',
    url: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
  },
  {
    label: 'Gala nocturna y brindis',
    url: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
  },
] as const;
