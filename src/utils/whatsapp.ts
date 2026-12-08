export interface LeadFormData {
  name: string;
  phone: string;
  eventDate: string;
  location: string;
}

export type LeadField = keyof LeadFormData;

export type ValidationErrors = Partial<Record<LeadField, string>>;

export const DEFAULT_WHATSAPP_NUMBER = '923003935529';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function sanitizeWhatsAppNumber(raw?: string | null): string {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return '';
  }
  return digits;
}

export function resolveWhatsAppNumber(search?: string, envNumber?: string): string {
  if (search) {
    const params = new URLSearchParams(search);
    const queryNum = sanitizeWhatsAppNumber(params.get('wa'));
    if (queryNum) {
      return queryNum;
    }
  }

  const envSanitized = sanitizeWhatsAppNumber(envNumber);
  if (envSanitized) {
    return envSanitized;
  }

  return DEFAULT_WHATSAPP_NUMBER;
}

export function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const probe = new Date(Date.UTC(year, month - 1, day));
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day
  );
}

export function formatEventDateDisplay(isoDate: string): string {
  const trimmed = isoDate.trim();
  if (!trimmed) {
    return 'Abhi Tay Nahi';
  }
  if (!isValidIsoDate(trimmed)) {
    return trimmed;
  }
  const [yearStr, monthStr, dayStr] = trimmed.split('-');
  const day = Number(dayStr);
  const monthIndex = Number(monthStr) - 1;
  return `${day} ${MONTH_NAMES[monthIndex]} ${yearStr}`;
}

export function validateLeadForm(data: LeadFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  const trimmedName = data.name.trim();
  if (!trimmedName) {
    errors.name = 'Meherbani apna naam likhein.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Naam kam az kam 2 haroof ka hona chahiye.';
  }

  const trimmedPhone = data.phone.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Meherbani apna phone number likhein.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Sahi phone number likhein (7 se 15 hindse).';
  }

  const trimmedDate = data.eventDate.trim();
  if (trimmedDate && !isValidIsoDate(trimmedDate)) {
    errors.eventDate = 'Meherbani sahi tareekh chunein.';
  }

  const trimmedLocation = data.location.trim();
  if (!trimmedLocation) {
    errors.location = 'Meherbani event ki jagah likhein.';
  } else if (trimmedLocation.length < 2) {
    errors.location = 'Jagah kam az kam 2 haroof ki honi chahiye.';
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWhatsAppMessage(data: LeadFormData): string {
  const cleanName = data.name.trim();
  const cleanPhone = data.phone.trim();
  const formattedDate = formatEventDateDisplay(data.eventDate);
  const cleanLocation = data.location.trim();

  return [
    'Assalam-o-Alaikum Noor Lights and Decorating,',
    'Mujhe event lights aur decoration ke baare mein maloomat chahiye:',
    '',
    `Naam: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Event Ki Tareekh: ${formattedDate}`,
    `Jagah: ${cleanLocation}`,
  ].join('\n');
}

export function buildWhatsAppUrl(data: LeadFormData, whatsappNumber: string): string {
  const targetNumber = sanitizeWhatsAppNumber(whatsappNumber) || DEFAULT_WHATSAPP_NUMBER;
  const message = buildWhatsAppMessage(data);
  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}
