import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import type {NextFunction, Request, Response} from 'express';
import {createServer as createViteServer} from 'vite';

dotenv.config();

type SupportedLang = 'es' | 'fr' | 'en';
type CreationTheme = 'love' | 'kids' | 'celebration';

interface PolaroidInput {
  id: string;
  imageUrl: string;
  caption: string;
  names: string;
}

interface RsvpEntry {
  id: string;
  guestName: string;
  guestCount: number;
  message: string;
  createdAt: string;
}

interface PasswordHashStore {
  salt: string;
  hash: string;
  createdAt: string;
}

interface ClientCodeRecord {
  id: string;
  label: string;
  email?: string;
  salt: string;
  hash: string;
  stripeSessionHash?: string;
  createdAt: string;
}

interface CreationRecord {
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
  polaroids: PolaroidInput[];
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
  editPasswordHash: PasswordHashStore | null;
  ownerClientId?: string;
  isSample: boolean;
  updatedAt: string;
}

type PublicCreationRecord = Omit<CreationRecord, 'editPasswordHash'> & {
  hasEditPassword: boolean;
};

interface PersistedStore {
  adminCredential: PasswordHashStore | null;
  clientCodes: ClientCodeRecord[];
  claimedSessionHashes: string[];
  creations: Record<string, CreationRecord>;
  letters?: Record<string, Partial<CreationRecord>>;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.resolve(DATA_DIR, 'store.json');

if (!STORE_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid store path configuration');
}

const SESSION_SIGNING_KEY =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

const LOCAL_ASSET_REGEX = /^\/src\/assets\/images\/[a-zA-Z0-9_-]+\.jpg$/;
const SLUG_REGEX = /^[a-z0-9-]{3,64}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

const SAMPLE_LOVE: CreationRecord = {
  id: 'greg-cris',
  theme: 'love',
  defaultLang: 'es',
  welcomeTitle: 'Para el amor de mi vida',
  fromSignature: 'de Greg',
  honoreeName: 'Cris',
  honoreeAge: '',
  primaryButtonLabel: 'Te amo ♥',
  secondaryButtonLabel: 'No',
  specialDateISO: '2025-11-12',
  startDateTimeISO: '2025-11-12T19:30',
  coupleNames: 'Greg & Cris',
  firstPhotoUrl: '/src/assets/images/first_photo_together_1796527477108.jpg',
  firstPhotoCaption: 'Primera foto juntos',
  songLabel: 'Nuestra canción',
  songSubtitle: 'Édith Piaf — La Vie En Rose',
  songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
  counterSubtitle: '365 DÍAS A TU LADO',
  polaroids: [
    {
      id: 'p1',
      imageUrl: '/src/assets/images/polaroid_cafe_morning_1796527477186.jpg',
      caption: 'Cafés lentos de domingo',
      names: 'Greg & Cris',
    },
    {
      id: 'p2',
      imageUrl: '/src/assets/images/polaroid_coastal_sunset_1796527478229.jpg',
      caption: 'Atardecer frente al mar',
      names: 'Greg & Cris',
    },
    {
      id: 'p3',
      imageUrl: '/src/assets/images/polaroid_evening_walk_1796527478042.jpg',
      caption: 'Bajo la lluvia de noviembre',
      names: 'Greg & Cris',
    },
  ],
  envelopeHint: 'Hay algo dentro para ti',
  letterTitle: 'Mi amor,',
  letterBody:
    'Desde aquella tarde de noviembre en que nuestras miradas encontraron calma en medio del ruido, cada día contigo se ha convertido en mi lugar favorito en el mundo.\n\nGracias por las risas compartidas frente a dos tazas de café, por tu mano sosteniendo la mía cuando la ciudad se enfría, y por recordarme que lo extraordinario vive en los detalles pequeños que construimos juntos.\n\nNo importa cuántas páginas pasen ni cuántos inviernos lleguen: siempre quiero volver a elegirte, con la misma ternura del primer día.',
  finalQuestion: '¿Te gustaría seguir escribiendo nuestra historia?',
  acceptButtonLabel: 'Sí, quiero ♥',
  acceptConfirmation:
    'Por mil capítulos más a tu lado. Gracias por hacer de cada día un hogar.',
  closingLabel: 'HECHO CON AMOR',
  closingSignature: 'TUYO',
  closingPhotoUrl: '/src/assets/images/closing_hands_letter_1796527478486.jpg',
  eventVenue: '',
  eventAddress: '',
  eventMapUrl: '',
  eventTimeLabel: '',
  eventNote: '',
  rsvpEnabled: false,
  rsvpEntries: [],
  editPasswordHash: null,
  isSample: true,
  updatedAt: '2026-12-05T00:00:00.000Z',
};

const SAMPLE_KIDS: CreationRecord = {
  id: 'leo-7',
  theme: 'kids',
  defaultLang: 'es',
  welcomeTitle: '¡Leo cumple 7 años!',
  fromSignature: 'Acompáñanos a una tarde llena de juegos y pastel',
  honoreeName: 'Leo',
  honoreeAge: '7',
  primaryButtonLabel: '¡Abrir invitación!',
  secondaryButtonLabel: 'Más tarde',
  specialDateISO: '2027-05-15',
  startDateTimeISO: '2027-05-15T16:00',
  coupleNames: 'Fiesta de Leo',
  firstPhotoUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
  firstPhotoCaption: '¡Listos para celebrar en grande!',
  songLabel: 'Canción de la fiesta',
  songSubtitle: 'Música alegre para bailar y jugar',
  songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
  counterSubtitle: 'FALTA MUY POCO PARA CELEBRAR',
  polaroids: [
    {
      id: 'k1',
      imageUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
      caption: 'Pastel, globos y piñata en el jardín',
      names: 'Leo · 7 años',
    },
  ],
  envelopeHint: '',
  letterTitle: '¡Te esperamos!',
  letterBody:
    'Ven con ropa cómoda para correr en el jardín, romper la piñata y compartir una tarde inolvidable con todos los amigos.',
  finalQuestion: '¿Nos acompañas?',
  acceptButtonLabel: '¡Allí estaremos!',
  acceptConfirmation: '¡Qué alegría contar contigo!',
  closingLabel: 'CON CARIÑO',
  closingSignature: 'FAMILIA DE LEO',
  closingPhotoUrl: '/src/assets/images/kids_birthday_celebration_1796528546527.jpg',
  eventVenue: 'Jardín El Bosque Encantado',
  eventAddress: 'Calle de los Pinos 148, Zona Jardines',
  eventMapUrl: 'https://maps.google.com/?q=Jardin+El+Bosque',
  eventTimeLabel: '16:00 – 20:00 hrs',
  eventNote:
    'Habrá mesa de frutas, snacks saludables y área de juegos supervisada. Por favor avísanos si algún peque tiene alergias alimentarias.',
  rsvpEnabled: true,
  rsvpEntries: [
    {
      id: 'rsvp-sample-1',
      guestName: 'Familia Morales (Mateo)',
      guestCount: 2,
      message: '¡Feliz cumple Leo! Ahí estaremos puntuales para el pastel.',
      createdAt: '2026-12-05T12:00:00.000Z',
    },
  ],
  editPasswordHash: null,
  isSample: true,
  updatedAt: '2026-12-05T00:00:00.000Z',
};

const SAMPLE_CELEBRATION: CreationRecord = {
  id: 'gala-sofia',
  theme: 'celebration',
  defaultLang: 'es',
  welcomeTitle: 'Los 30 de Sofía',
  fromSignature: 'Una noche para brindar por todo lo vivido y lo que viene',
  honoreeName: 'Sofía',
  honoreeAge: '30',
  primaryButtonLabel: 'Ver invitación',
  secondaryButtonLabel: '',
  specialDateISO: '2027-06-20',
  startDateTimeISO: '2027-06-20T20:30',
  coupleNames: 'Celebración de Sofía',
  firstPhotoUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
  firstPhotoCaption: 'Brindis bajo las luces de verano',
  songLabel: 'Banda sonora de la noche',
  songSubtitle: 'Édith Piaf — La Vie En Rose',
  songUrl: 'https://www.youtube.com/watch?v=64p-uLtDQhA',
  counterSubtitle: 'CUENTA REGRESIVA PARA EL BRINDIS',
  polaroids: [
    {
      id: 'c1',
      imageUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
      caption: 'Cena y música en terraza',
      names: 'Sofía · 30 Años',
    },
    {
      id: 'c2',
      imageUrl: '/src/assets/images/polaroid_cafe_morning_1796527477186.jpg',
      caption: 'Brindando por una década de amistad',
      names: 'Sofía & Amigos',
    },
  ],
  envelopeHint: '',
  letterTitle: 'Queridos amigos,',
  letterBody:
    'Treinta años se sienten mejor cuando se celebran rodeados de quienes han sido hogar, risa y compañía en cada etapa. Los espero para cenar, brindar y bailar hasta medianoche.',
  finalQuestion: '¿Confirmas tu asistencia?',
  acceptButtonLabel: 'Confirmar asistencia',
  acceptConfirmation: '¡Gracias por confirmar! Te esperamos para brindar juntos.',
  closingLabel: 'CON GRATITUD',
  closingSignature: 'SOFÍA',
  closingPhotoUrl: '/src/assets/images/evening_gala_celebration_1796528547335.jpg',
  eventVenue: 'Terraza Mirador Belvedere',
  eventAddress: 'Paseo de la Reforma 412, Piso 8',
  eventMapUrl: 'https://maps.google.com/?q=Terraza+Mirador',
  eventTimeLabel: '20:30 hrs · Cena & Brindis',
  eventNote:
    'Código de vestimenta: cóctel elegante. Contaremos con valet parking en la entrada principal.',
  rsvpEnabled: true,
  rsvpEntries: [
    {
      id: 'rsvp-cel-1',
      guestName: 'Camila & Andrés',
      guestCount: 2,
      message: '¡Qué emoción celebrar tus 30, Sofi! Brindaremos en grande.',
      createdAt: '2026-12-05T14:00:00.000Z',
    },
  ],
  editPasswordHash: null,
  isSample: true,
  updatedAt: '2026-12-05T00:00:00.000Z',
};

const SAMPLES_BY_ID: Record<string, CreationRecord> = {
  [SAMPLE_LOVE.id]: SAMPLE_LOVE,
  [SAMPLE_KIDS.id]: SAMPLE_KIDS,
  [SAMPLE_CELEBRATION.id]: SAMPLE_CELEBRATION,
};

function normalizeCreation(raw: Partial<CreationRecord>, fallback: CreationRecord): CreationRecord {
  return {
    ...fallback,
    ...raw,
    theme:
      raw.theme === 'love' || raw.theme === 'kids' || raw.theme === 'celebration'
        ? raw.theme
        : fallback.theme,
    rsvpEnabled:
      typeof raw.rsvpEnabled === 'boolean' ? raw.rsvpEnabled : fallback.rsvpEnabled,
    rsvpEntries: Array.isArray(raw.rsvpEntries) ? raw.rsvpEntries : fallback.rsvpEntries,
    editPasswordHash: raw.editPasswordHash ?? null,
    ownerClientId: typeof raw.ownerClientId === 'string' ? raw.ownerClientId : undefined,
    honoreeName: typeof raw.honoreeName === 'string' ? raw.honoreeName : fallback.honoreeName,
    honoreeAge: typeof raw.honoreeAge === 'string' ? raw.honoreeAge : fallback.honoreeAge,
    eventVenue: typeof raw.eventVenue === 'string' ? raw.eventVenue : fallback.eventVenue,
    eventAddress: typeof raw.eventAddress === 'string' ? raw.eventAddress : fallback.eventAddress,
    eventMapUrl: typeof raw.eventMapUrl === 'string' ? raw.eventMapUrl : fallback.eventMapUrl,
    eventTimeLabel:
      typeof raw.eventTimeLabel === 'string' ? raw.eventTimeLabel : fallback.eventTimeLabel,
    eventNote: typeof raw.eventNote === 'string' ? raw.eventNote : fallback.eventNote,
  };
}

function ensureStore(): PersistedStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  if (!fs.existsSync(STORE_FILE)) {
    const initial: PersistedStore = {
      adminCredential: null,
      clientCodes: [],
      claimedSessionHashes: [],
      creations: {
        [SAMPLE_LOVE.id]: SAMPLE_LOVE,
        [SAMPLE_KIDS.id]: SAMPLE_KIDS,
        [SAMPLE_CELEBRATION.id]: SAMPLE_CELEBRATION,
      },
    };
    fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), {
      encoding: 'utf8',
      mode: 0o600,
    });
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    const creations: Record<string, CreationRecord> = {};

    const sourceMap =
      parsed.creations && typeof parsed.creations === 'object'
        ? parsed.creations
        : parsed.letters && typeof parsed.letters === 'object'
          ? parsed.letters
          : {};

    for (const [id, item] of Object.entries(sourceMap)) {
      if (item && typeof item === 'object') {
        const base = SAMPLES_BY_ID[id] || SAMPLE_LOVE;
        creations[id] = normalizeCreation(item, base);
      }
    }

    for (const sample of Object.values(SAMPLES_BY_ID)) {
      if (!creations[sample.id]) {
        creations[sample.id] = sample;
      }
    }

    const clientCodes = Array.isArray(parsed.clientCodes)
      ? parsed.clientCodes.filter(
          (item): item is ClientCodeRecord =>
            Boolean(
              item &&
                typeof item.id === 'string' &&
                typeof item.label === 'string' &&
                typeof item.salt === 'string' &&
                typeof item.hash === 'string',
            ),
        )
      : [];

    const claimedSessionHashes = Array.isArray(parsed.claimedSessionHashes)
      ? parsed.claimedSessionHashes.filter((h): h is string => typeof h === 'string')
      : [];

    return {
      adminCredential: parsed.adminCredential ?? null,
      clientCodes,
      claimedSessionHashes,
      creations,
    };
  } catch {
    return {
      adminCredential: null,
      clientCodes: [],
      claimedSessionHashes: [],
      creations: {
        [SAMPLE_LOVE.id]: SAMPLE_LOVE,
        [SAMPLE_KIDS.id]: SAMPLE_KIDS,
        [SAMPLE_CELEBRATION.id]: SAMPLE_CELEBRATION,
      },
    };
  }
}

let store: PersistedStore = ensureStore();

function persistStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, {recursive: true});
  }
  const tmpFile = path.resolve(DATA_DIR, `store.${process.pid}.tmp.json`);
  if (!tmpFile.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temp store path');
  }
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), {
    encoding: 'utf8',
    mode: 0o600,
  });
  fs.renameSync(tmpFile, STORE_FILE);
}

function toPublicCreation(record: CreationRecord): PublicCreationRecord {
  const {editPasswordHash, ...rest} = record;
  return {
    ...rest,
    hasEditPassword: Boolean(editPasswordHash),
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface EnvClientCode {
  id: string;
  label: string;
  email?: string;
  code: string;
}

function getEnvSecrets(): {
  adminPassword: string;
  creatorToken: string;
  clientAccessCodes: EnvClientCode[];
} {
  const rawList = (process.env.CLIENT_ACCESS_CODES || '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

  const clientAccessCodes: EnvClientCode[] = rawList.map((entry) => {
    const sepIdx = entry.indexOf(':');
    if (sepIdx > 0 && sepIdx < entry.length - 1) {
      const left = entry.slice(0, sepIdx).trim();
      const code = entry.slice(sepIdx + 1).trim();
      const email = EMAIL_REGEX.test(left.toLowerCase()) ? left.toLowerCase() : undefined;
      const id = `env-${crypto.createHash('sha256').update(left + ':' + code).digest('hex').slice(0, 12)}`;
      return {id, label: left, email, code};
    }
    const id = `env-${crypto.createHash('sha256').update(entry).digest('hex').slice(0, 12)}`;
    return {id, label: 'Cliente', code: entry};
  });

  return {
    adminPassword: process.env.ADMIN_PASSWORD?.trim() || '',
    creatorToken: process.env.CREATOR_ACCESS_TOKEN?.trim() || '',
    clientAccessCodes,
  };
}

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPassword(password: string): PasswordHashStore {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return {
    salt,
    hash: derived,
    createdAt: new Date().toISOString(),
  };
}

function verifyStoredPassword(
  password: string,
  cred: Pick<PasswordHashStore, 'salt' | 'hash'>,
): boolean {
  const derived = crypto.scryptSync(password, cred.salt, 64);
  const stored = Buffer.from(cred.hash, 'hex');
  if (derived.length !== stored.length) {
    return false;
  }
  return crypto.timingSafeEqual(derived, stored);
}

interface TokenClaims {
  role: 'admin' | 'client' | 'item';
  clientId?: string;
  scopeId?: string;
  iat: number;
  exp: number;
}

function issueSessionToken(
  role: 'admin' | 'client' | 'item',
  opts?: {clientId?: string; scopeId?: string},
): string {
  const payload: TokenClaims = {
    role,
    ...(opts?.clientId ? {clientId: opts.clientId} : {}),
    ...(opts?.scopeId ? {scopeId: opts.scopeId} : {}),
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

function verifySessionToken(token: string): TokenClaims | null {
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) {
    return null;
  }
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(encodedPayload)
    .digest('base64url');
  if (!timingSafeEqualString(sig, expectedSig)) {
    return null;
  }
  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as Partial<TokenClaims>;
    if (payload.role !== 'admin' && payload.role !== 'client' && payload.role !== 'item') {
      return null;
    }
    if (payload.role === 'client' && typeof payload.clientId !== 'string') {
      return null;
    }
    if (typeof payload.exp !== 'number' || Date.now() > payload.exp) {
      return null;
    }
    return payload as TokenClaims;
  } catch {
    return null;
  }
}

function resolveAuthContext(req: Request): TokenClaims | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return null;
  }
  const {creatorToken} = getEnvSecrets();
  if (creatorToken && timingSafeEqualString(token, creatorToken)) {
    return {role: 'admin', iat: Date.now(), exp: Date.now() + 3600000};
  }
  return verifySessionToken(token);
}

// In-memory sliding-window rate limiter
const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 15 * 60 * 1000;

function checkRateLimit(key: string, maxAttempts: number): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (timestamps.length >= maxAttempts) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const claims = resolveAuthContext(req);
  if (!claims || claims.role !== 'admin') {
    res.status(401).json({error: 'Administrator authentication required'});
    return;
  }
  next();
}

function sanitizeText(
  value: unknown,
  maxLen: number,
  fieldName: string,
  required = true,
): string {
  if (typeof value !== 'string') {
    if (!required && (value === undefined || value === null)) {
      return '';
    }
    throw new Error(`Invalid text for ${fieldName}`);
  }
  const cleaned = value.replace(/\r\n/g, '\n').trim();
  if (required && cleaned.length === 0) {
    throw new Error(`${fieldName} is required`);
  }
  if (cleaned.length > maxLen) {
    throw new Error(`${fieldName} exceeds maximum length of ${maxLen}`);
  }
  return cleaned;
}

function sanitizeImageUrl(value: unknown, fieldName: string): string {
  if (typeof value !== 'string') {
    throw new Error(`Invalid URL for ${fieldName}`);
  }
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 1000) {
    throw new Error(`Invalid URL length for ${fieldName}`);
  }
  if (LOCAL_ASSET_REGEX.test(trimmed)) {
    return trimmed;
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`${fieldName} must be a valid https:// URL`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`${fieldName} must use https://`);
  }
  return parsed.toString();
}

function sanitizeOptionalHttpsUrl(value: unknown, fieldName: string): string {
  if (typeof value !== 'string') {
    if (value === undefined || value === null) return '';
    throw new Error(`Invalid URL for ${fieldName}`);
  }
  const trimmed = value.trim();
  if (trimmed === '') {
    return '';
  }
  if (trimmed.length > 1000) {
    throw new Error(`${fieldName} exceeds maximum URL length`);
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`${fieldName} must be a valid https:// URL`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`${fieldName} must use https://`);
  }
  return parsed.toString();
}

function extractYouTubeVideoId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed || trimmed.length > 1000) {
    return null;
  }
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }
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
}

function sanitizeSongUrl(value: unknown): string {
  if (typeof value !== 'string') {
    if (value === undefined || value === null) return '';
    throw new Error('Invalid song URL');
  }
  const trimmed = value.trim();
  if (trimmed === '') {
    return '';
  }
  const videoId = extractYouTubeVideoId(trimmed);
  if (!videoId) {
    throw new Error(
      'Song URL must be a valid YouTube link (watch?v=, youtu.be/, shorts/) or 11-character video ID',
    );
  }
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function validateAndSanitizeCreation(
  input: unknown,
  existing: CreationRecord | null,
  forcedSlug?: string,
): CreationRecord {
  if (!input || typeof input !== 'object') {
    throw new Error('Invalid creation payload');
  }
  const body = input as Record<string, unknown>;
  const rawId = forcedSlug ?? body.id;
  if (typeof rawId !== 'string' || !SLUG_REGEX.test(rawId.trim().toLowerCase())) {
    throw new Error(
      'Slug ID must be 3–64 lowercase letters, numbers, or hyphens',
    );
  }
  const id = rawId.trim().toLowerCase();

  const theme = body.theme;
  if (theme !== 'love' && theme !== 'kids' && theme !== 'celebration') {
    throw new Error('theme must be love, kids, or celebration');
  }

  const lang = body.defaultLang;
  if (lang !== 'es' && lang !== 'fr' && lang !== 'en') {
    throw new Error('defaultLang must be es, fr, or en');
  }

  const specialDateISO = sanitizeText(body.specialDateISO, 20, 'specialDateISO');
  if (!DATE_REGEX.test(specialDateISO) || Number.isNaN(Date.parse(specialDateISO))) {
    throw new Error('specialDateISO must be a valid YYYY-MM-DD date');
  }

  const startDateTimeISO = sanitizeText(body.startDateTimeISO, 40, 'startDateTimeISO');
  if (Number.isNaN(Date.parse(startDateTimeISO))) {
    throw new Error('startDateTimeISO must be a valid date and time');
  }

  if (!Array.isArray(body.polaroids) || body.polaroids.length === 0 || body.polaroids.length > 8) {
    throw new Error('Provide between 1 and 8 gallery photos');
  }

  const polaroids: PolaroidInput[] = body.polaroids.map((item, idx) => {
    if (!item || typeof item !== 'object') {
      throw new Error(`Invalid photo item at index ${idx}`);
    }
    const p = item as Record<string, unknown>;
    return {
      id: sanitizeText(p.id || `p-${idx + 1}`, 32, `polaroids[${idx}].id`),
      imageUrl: sanitizeImageUrl(p.imageUrl, `polaroids[${idx}].imageUrl`),
      caption: sanitizeText(p.caption, 120, `polaroids[${idx}].caption`, false),
      names: sanitizeText(p.names, 80, `polaroids[${idx}].names`),
    };
  });

  // Handle optional per-card edit password update
  let nextEditPasswordHash = existing?.editPasswordHash ?? null;
  if (typeof body.newEditPassword === 'string' && body.newEditPassword.length > 0) {
    const newPw = body.newEditPassword;
    if (newPw.length < 6 || newPw.length > 128) {
      throw new Error('Individual edit password must be 6–128 characters');
    }
    nextEditPasswordHash = hashPassword(newPw);
  } else if (body.clearEditPassword === true) {
    nextEditPasswordHash = null;
  }

  const isLove = theme === 'love';

  return {
    id,
    theme,
    defaultLang: lang,
    welcomeTitle: sanitizeText(body.welcomeTitle, 140, 'welcomeTitle'),
    fromSignature: sanitizeText(body.fromSignature, 140, 'fromSignature', false),
    honoreeName: sanitizeText(body.honoreeName, 80, 'honoreeName', false),
    honoreeAge: sanitizeText(body.honoreeAge, 20, 'honoreeAge', false),
    primaryButtonLabel: sanitizeText(body.primaryButtonLabel, 50, 'primaryButtonLabel'),
    secondaryButtonLabel: sanitizeText(
      body.secondaryButtonLabel,
      40,
      'secondaryButtonLabel',
      false,
    ),
    specialDateISO,
    startDateTimeISO,
    coupleNames: sanitizeText(body.coupleNames, 80, 'coupleNames'),
    firstPhotoUrl: sanitizeImageUrl(body.firstPhotoUrl, 'firstPhotoUrl'),
    firstPhotoCaption: sanitizeText(body.firstPhotoCaption, 140, 'firstPhotoCaption', false),
    songLabel: sanitizeText(body.songLabel, 100, 'songLabel', false),
    songSubtitle: sanitizeText(body.songSubtitle, 120, 'songSubtitle', false),
    songUrl: sanitizeSongUrl(body.songUrl),
    counterSubtitle: sanitizeText(body.counterSubtitle, 120, 'counterSubtitle', false),
    polaroids,
    envelopeHint: sanitizeText(body.envelopeHint, 120, 'envelopeHint', isLove),
    letterTitle: sanitizeText(body.letterTitle, 140, 'letterTitle', false),
    letterBody: sanitizeText(body.letterBody, 6000, 'letterBody', isLove),
    finalQuestion: sanitizeText(body.finalQuestion, 160, 'finalQuestion', false),
    acceptButtonLabel: sanitizeText(body.acceptButtonLabel, 60, 'acceptButtonLabel', false),
    acceptConfirmation: sanitizeText(
      body.acceptConfirmation,
      300,
      'acceptConfirmation',
      false,
    ),
    closingLabel: sanitizeText(body.closingLabel, 80, 'closingLabel', false),
    closingSignature: sanitizeText(body.closingSignature, 80, 'closingSignature', false),
    closingPhotoUrl: body.closingPhotoUrl
      ? sanitizeImageUrl(body.closingPhotoUrl, 'closingPhotoUrl')
      : sanitizeImageUrl(body.firstPhotoUrl, 'firstPhotoUrl'),
    eventVenue: sanitizeText(body.eventVenue, 140, 'eventVenue', false),
    eventAddress: sanitizeText(body.eventAddress, 200, 'eventAddress', false),
    eventMapUrl: sanitizeOptionalHttpsUrl(body.eventMapUrl, 'eventMapUrl'),
    eventTimeLabel: sanitizeText(body.eventTimeLabel, 80, 'eventTimeLabel', false),
    eventNote: sanitizeText(body.eventNote, 500, 'eventNote', false),
    rsvpEnabled: Boolean(body.rsvpEnabled),
    rsvpEntries: existing?.rsvpEntries ?? [],
    editPasswordHash: nextEditPasswordHash,
    ownerClientId: existing?.ownerClientId,
    isSample: Boolean(SAMPLES_BY_ID[id]) && Boolean(existing?.isSample),
    updatedAt: new Date().toISOString(),
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({limit: '120kb'}));

  // Auth status
  app.get('/api/auth/status', (_req, res) => {
    const {adminPassword, creatorToken, clientAccessCodes} = getEnvSecrets();
    const hasClientCodes = clientAccessCodes.length > 0 || store.clientCodes.length > 0;
    res.json({
      configured: Boolean(adminPassword || creatorToken || store.adminCredential || hasClientCodes),
      mode: adminPassword || creatorToken ? 'env' : store.adminCredential ? 'claimed' : 'unclaimed',
      hasClientCodes,
    });
  });

  // Verify unique client / creator access key (POST /api/verify-code)
  app.post('/api/verify-code', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`verify-code:${ip}`, 15)) {
      res.status(429).json({
        valid: false,
        error: 'Demasiados intentos. Espera unos minutos antes de intentar nuevamente.',
      });
      return;
    }

    const rawCode =
      typeof req.body?.code === 'string'
        ? req.body.code.trim()
        : typeof req.body?.password === 'string'
          ? req.body.password.trim()
          : '';

    if (!rawCode || rawCode.length > 128) {
      res.status(400).json({
        valid: false,
        error: 'Ingresa tu clave única de acceso (ejemplo: FERGO-XXXX-XXXX).',
      });
      return;
    }

    const {adminPassword, creatorToken, clientAccessCodes} = getEnvSecrets();

    // 1. Check server-side administrator password / token
    if (adminPassword && timingSafeEqualString(rawCode, adminPassword)) {
      const token = issueSessionToken('admin');
      res.json({valid: true, token, role: 'admin', clientLabel: 'Admin'});
      return;
    }
    if (creatorToken && timingSafeEqualString(rawCode, creatorToken)) {
      const token = issueSessionToken('admin');
      res.json({valid: true, token, role: 'admin', clientLabel: 'Admin'});
      return;
    }
    if (!adminPassword && !creatorToken && store.adminCredential) {
      if (verifyStoredPassword(rawCode, store.adminCredential)) {
        const token = issueSessionToken('admin');
        res.json({valid: true, token, role: 'admin', clientLabel: 'Admin'});
        return;
      }
    }

    // 2. Check server-configured unique client keys in env (CLIENT_ACCESS_CODES)
    for (const envClient of clientAccessCodes) {
      if (timingSafeEqualString(rawCode, envClient.code)) {
        const token = issueSessionToken('client', {clientId: envClient.id});
        res.json({
          valid: true,
          token,
          role: 'client',
          clientId: envClient.id,
          clientLabel: envClient.label,
        });
        return;
      }
    }

    // 3. Check persisted per-client hashed keys
    for (const clientRec of store.clientCodes) {
      if (verifyStoredPassword(rawCode, clientRec)) {
        const token = issueSessionToken('client', {clientId: clientRec.id});
        res.json({
          valid: true,
          token,
          role: 'client',
          clientId: clientRec.id,
          clientLabel: clientRec.label,
        });
        return;
      }
    }

    res.status(401).json({
      valid: false,
      error: 'Clave de acceso inválida. Verifica tu clave e inténtalo nuevamente.',
    });
  });

  // Global admin login
  app.post('/api/auth/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`login:${ip}`, 15)) {
      res.status(429).json({error: 'Too many attempts. Please wait a few minutes.'});
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({error: 'Access code is required.'});
      return;
    }
    const {adminPassword, creatorToken} = getEnvSecrets();
    let authorized = false;

    if (adminPassword && timingSafeEqualString(password, adminPassword)) {
      authorized = true;
    } else if (creatorToken && timingSafeEqualString(password, creatorToken)) {
      authorized = true;
    } else if (!adminPassword && !creatorToken && store.adminCredential) {
      authorized = verifyStoredPassword(password, store.adminCredential);
    }

    if (!authorized) {
      res.status(401).json({error: 'Invalid administrator password or access token.'});
      return;
    }

    const token = issueSessionToken('admin');
    res.json({token, role: 'admin'});
  });

  // Per-card / per-event isolated password login
  app.post('/api/creations/:id/auth', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`item-auth:${ip}`, 15)) {
      res.status(429).json({error: 'Too many attempts. Please wait a few minutes.'});
      return;
    }
    const slug = (req.params.id || '').trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      res.status(400).json({error: 'Invalid creation identifier'});
      return;
    }
    const found = store.creations[slug];
    if (!found) {
      res.status(404).json({error: 'Creation not found'});
      return;
    }
    if (!found.editPasswordHash) {
      res.status(403).json({
        error: 'This creation does not have an individual edit password configured.',
      });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || !verifyStoredPassword(password, found.editPasswordHash)) {
      res.status(401).json({error: 'Invalid edit password for this creation.'});
      return;
    }
    const token = issueSessionToken('item', {scopeId: slug});
    res.json({
      token,
      role: 'item',
      scopeId: slug,
      creation: toPublicCreation(found),
    });
  });

  // Admin only: List unique client access accounts (never exposes hashes/salts)
  app.get('/api/client-codes', requireAdminAuth, (_req, res) => {
    const clientCodes = store.clientCodes.map((c) => ({
      id: c.id,
      label: c.email ? `${c.label} (${c.email})` : c.label,
      createdAt: c.createdAt,
    }));
    res.json({clientCodes});
  });

  // Admin only: Create a unique per-client password
  app.post('/api/client-codes', requireAdminAuth, (req, res) => {
    try {
      const label = sanitizeText(req.body?.label, 80, 'label');
      const rawEmail =
        typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
      if (rawEmail && (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 160)) {
        res.status(400).json({error: 'El correo del cliente no es válido.'});
        return;
      }
      const rawCode = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
      if (rawCode.length < 6 || rawCode.length > 128) {
        res.status(400).json({
          error: 'La clave del cliente debe tener entre 6 y 128 caracteres.',
        });
        return;
      }
      const hashed = hashPassword(rawCode);
      const record: ClientCodeRecord = {
        id: `cli-${crypto.randomBytes(6).toString('hex')}`,
        label,
        ...(rawEmail ? {email: rawEmail} : {}),
        salt: hashed.salt,
        hash: hashed.hash,
        createdAt: hashed.createdAt,
      };
      store.clientCodes = [record, ...store.clientCodes];
      persistStore();
      res.status(201).json({
        clientCode: {
          id: record.id,
          label: record.email ? `${record.label} (${record.email})` : record.label,
          createdAt: record.createdAt,
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Invalid client key input';
      res.status(400).json({error: msg});
    }
  });

  // Admin only: Revoke a unique per-client password
  app.delete('/api/client-codes/:id', requireAdminAuth, (req, res) => {
    const id = (req.params.id || '').trim();
    const before = store.clientCodes.length;
    store.clientCodes = store.clientCodes.filter((c) => c.id !== id);
    if (store.clientCodes.length === before) {
      res.status(404).json({error: 'Client code not found'});
      return;
    }
    persistStore();
    res.json({deleted: true});
  });

  // Public single creation retrieval (or by theme sample)
  app.get('/api/creations/:id', (req, res) => {
    const rawId = (req.params.id || '').trim().toLowerCase();
    if (rawId === 'default') {
      res.json({creation: toPublicCreation(store.creations[SAMPLE_LOVE.id] || SAMPLE_LOVE)});
      return;
    }
    if (!SLUG_REGEX.test(rawId)) {
      res.status(400).json({error: 'Invalid creation identifier'});
      return;
    }
    const found = store.creations[rawId];
    if (!found) {
      res.status(404).json({error: 'Creation not found'});
      return;
    }
    res.json({creation: toPublicCreation(found)});
  });

  // Public samples listing (returns only the 3 preloaded sample creations for instant theme switching)
  app.get('/api/samples', (_req, res) => {
    const samples = Object.keys(SAMPLES_BY_ID)
      .map((id) => store.creations[id] || SAMPLES_BY_ID[id])
      .map(toPublicCreation);
    res.json({samples});
  });

  // Public RSVP / Guestbook submission for Kids Party & Celebration modes
  app.post('/api/creations/:id/rsvp', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`rsvp:${ip}`, 25)) {
      res.status(429).json({error: 'Too many submissions. Please wait a moment.'});
      return;
    }
    const slug = (req.params.id || '').trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      res.status(400).json({error: 'Invalid creation identifier'});
      return;
    }
    const found = store.creations[slug];
    if (!found) {
      res.status(404).json({error: 'Creation not found'});
      return;
    }
    if (!found.rsvpEnabled || found.theme === 'love') {
      res.status(400).json({error: 'RSVP is not enabled for this creation'});
      return;
    }
    try {
      const guestName = sanitizeText(req.body?.guestName, 60, 'guestName');
      const rawCount = Number(req.body?.guestCount ?? 1);
      if (!Number.isInteger(rawCount) || rawCount < 1 || rawCount > 20) {
        res.status(400).json({error: 'Guest count must be between 1 and 20'});
        return;
      }
      const message = sanitizeText(req.body?.message, 280, 'message', false);

      const entry: RsvpEntry = {
        id: `rsvp-${crypto.randomBytes(6).toString('hex')}`,
        guestName,
        guestCount: rawCount,
        message,
        createdAt: new Date().toISOString(),
      };
      found.rsvpEntries = [entry, ...found.rsvpEntries].slice(0, 100);
      persistStore();
      res.status(201).json({entry, rsvpEntries: found.rsvpEntries});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Invalid RSVP input';
      res.status(400).json({error: msg});
    }
  });

  // Protected (Admin or verified Client): List creations
  app.get('/api/creations', (req, res) => {
    const claims = resolveAuthContext(req);
    if (!claims || (claims.role !== 'admin' && claims.role !== 'client')) {
      res.status(401).json({error: 'Authentication required'});
      return;
    }
    const list = Object.values(store.creations)
      .filter((item) => {
        if (claims.role === 'admin') return true;
        return item.isSample || item.ownerClientId === claims.clientId;
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .map(toPublicCreation);
    res.json({creations: list});
  });

  // Protected (Admin or verified Client): Create new creation
  app.post('/api/creations', (req, res) => {
    const claims = resolveAuthContext(req);
    if (!claims || (claims.role !== 'admin' && claims.role !== 'client')) {
      res.status(401).json({error: 'Authentication required'});
      return;
    }
    try {
      const sanitized = validateAndSanitizeCreation(req.body, null);
      if (store.creations[sanitized.id]) {
        res.status(409).json({error: 'A creation with this slug ID already exists.'});
        return;
      }
      if (claims.role === 'client' && claims.clientId) {
        sanitized.ownerClientId = claims.clientId;
      }
      store.creations[sanitized.id] = sanitized;
      persistStore();
      res.status(201).json({creation: toPublicCreation(sanitized)});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Validation failed';
      res.status(400).json({error: msg});
    }
  });

  // Protected (Admin OR matching Client owner OR matching per-item edit token): Update creation
  app.put('/api/creations/:id', (req, res) => {
    const slug = (req.params.id || '').trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      res.status(400).json({error: 'Invalid creation identifier'});
      return;
    }
    const claims = resolveAuthContext(req);
    if (!claims) {
      res.status(401).json({error: 'Authentication required'});
      return;
    }
    const existing = store.creations[slug] || null;
    const isAdmin = claims.role === 'admin';
    const isScopedOwner = claims.role === 'item' && claims.scopeId === slug;
    const isClientOwner =
      claims.role === 'client' &&
      Boolean(existing && !existing.isSample && existing.ownerClientId === claims.clientId);

    if (!isAdmin && !isScopedOwner && !isClientOwner) {
      res.status(403).json({error: 'Not authorized to edit this creation'});
      return;
    }

    try {
      const sanitized = validateAndSanitizeCreation(req.body, existing, slug);
      if (SAMPLES_BY_ID[slug]) {
        sanitized.isSample = true;
      }
      if (claims.role === 'client' && claims.clientId && !sanitized.isSample) {
        sanitized.ownerClientId = claims.clientId;
      }
      store.creations[slug] = sanitized;
      persistStore();
      res.json({creation: toPublicCreation(sanitized)});
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Validation failed';
      res.status(400).json({error: msg});
    }
  });

  // Protected (Admin or matching Client owner): Delete custom creation
  app.delete('/api/creations/:id', (req, res) => {
    const slug = (req.params.id || '').trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      res.status(400).json({error: 'Invalid creation identifier'});
      return;
    }
    const claims = resolveAuthContext(req);
    if (!claims) {
      res.status(401).json({error: 'Authentication required'});
      return;
    }
    if (SAMPLES_BY_ID[slug]) {
      res.status(400).json({error: 'Cannot delete built-in sample creations.'});
      return;
    }
    const existing = store.creations[slug];
    if (!existing) {
      res.status(404).json({error: 'Creation not found'});
      return;
    }
    const isAdmin = claims.role === 'admin';
    const isClientOwner =
      claims.role === 'client' && existing.ownerClientId === claims.clientId;
    if (!isAdmin && !isClientOwner) {
      res.status(403).json({error: 'Not authorized to delete this creation'});
      return;
    }
    delete store.creations[slug];
    persistStore();
    res.json({deleted: true});
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Server error:', err.message);
    res.status(500).json({error: 'Unexpected server error'});
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FerGo Studio QR listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
