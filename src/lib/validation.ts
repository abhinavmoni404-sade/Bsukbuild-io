import { INDUSTRIES_LIST } from '../data/agencyData';

export const BUDGET_OPTIONS = [
  'Under ₹25,000 / month',
  '₹25,000 – ₹50,000 / month',
  '₹50,000 – ₹1,00,000 / month',
  '₹1,00,000+ / month',
  'International / Custom Currency',
  'Prefer to discuss',
] as const;

export const INDUSTRY_OPTIONS = [
  ...INDUSTRIES_LIST.map((item) => item.name),
  'Other',
] as const;

export const TIME_SLOTS = [
  '10:00 AM IST',
  '11:30 AM IST',
  '02:00 PM IST',
  '03:30 PM IST',
  '05:00 PM IST',
  '06:30 PM IST',
  'Flexible / International Timezone',
] as const;

export const SUBMISSION_COOLDOWN_MS = 30_000;

const EMAIL_PATTERN = /^[^@\s<>;"'\\]+@[^@\s<>;"'\\]+\.[^@\s<>;"'\\]{2,}$/;
const PHONE_CHAR_PATTERN = /^[+0-9\s\-()]{7,24}$/;
const DATE_PATTERN = /^([0-9]{4})-([0-9]{2})-([0-9]{2})$/;
const FIREBASE_UID_PATTERN = /^[a-zA-Z0-9_\-]{1,128}$/;

export function isValidEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length >= 5 && trimmed.length <= 160 && EMAIL_PATTERN.test(trimmed);
}

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!PHONE_CHAR_PATTERN.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidFirebaseUid(value: string): boolean {
  return FIREBASE_UID_PATTERN.test(value.trim());
}

export function isValidUpcomingDate(value: string): boolean {
  const match = DATE_PATTERN.exec(value.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;

  const candidate = new Date(Date.UTC(year, month - 1, day));
  if (
    candidate.getUTCFullYear() !== year ||
    candidate.getUTCMonth() !== month - 1 ||
    candidate.getUTCDate() !== day
  ) {
    return false;
  }

  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const maxUtc = Date.UTC(now.getUTCFullYear() + 1, now.getUTCMonth(), now.getUTCDate());
  const candidateMs = candidate.getTime();
  return candidateMs >= todayUtc && candidateMs <= maxUtc;
}

export function sanitizeEmail(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return isValidEmailAddress(trimmed) ? trimmed : fallback;
}

export function sanitizeHttpsUrl(value: unknown, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 300) return fallback;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || !parsed.hostname) return fallback;
    if (parsed.username || parsed.password) return fallback;
    return parsed.toString();
  } catch {
    return fallback;
  }
}

export function sanitizeInstagramUrl(value: unknown, fallback = ''): string {
  const safe = sanitizeHttpsUrl(value, '');
  if (!safe) return fallback;
  try {
    const parsed = new URL(safe);
    const host = parsed.hostname.toLowerCase();
    if (host === 'instagram.com' || host === 'www.instagram.com') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function sanitizeWhatsAppHref(phone: string): string | null {
  if (!isValidPhoneNumber(phone)) return null;
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}`;
}
