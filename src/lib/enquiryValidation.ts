export const ENQUIRY_CATEGORIES = [
  'School Transportation',
  'Private Bus Transportation',
  'Partnership',
  'General Enquiry',
  'Customer Support',
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

export const BUSINESS_ENQUIRY_CATEGORIES: ReadonlySet<EnquiryCategory> = new Set([
  'School Transportation',
  'Private Bus Transportation',
  'Partnership',
]);

export interface EnquiryFormInput {
  fullName: string;
  organizationName: string;
  phoneNumber: string;
  email: string;
  interestedIn: string;
  busCount: string;
  district: string;
  message: string;
  privacyConsent: boolean;
  website?: string; // Honeypot field
  formLoadedAt?: number;
}

export type EnquiryFieldName =
  | 'fullName'
  | 'organizationName'
  | 'phoneNumber'
  | 'email'
  | 'interestedIn'
  | 'busCount'
  | 'district'
  | 'message'
  | 'privacyConsent';

export type EnquiryValidationErrors = Partial<Record<EnquiryFieldName, string>>;

export interface EnquiryValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: EnquiryValidationErrors;
}

export interface SanitizedEnquiryRecord {
  id: string;
  fullName: string;
  organizationName: string;
  phoneNumber: string;
  email: string;
  interestedIn: EnquiryCategory;
  busCount: number | null;
  district: string;
  message: string;
  privacyConsent: true;
  createdAt: string;
}

export function isBusinessEnquiry(category: string): boolean {
  return BUSINESS_ENQUIRY_CATEGORIES.has(category as EnquiryCategory);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/[\s\-().+]/g, '');
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.trim();
  if (!cleaned) return false;
  if (!/^[+\d\s\-().]+$/.test(cleaned)) return false;
  const digits = normalizePhoneDigits(cleaned);
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return true; // Optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed) && trimmed.length <= 254;
}

export function validateEnquiryInput(
  input: EnquiryFormInput,
  options?: { nowMs?: number; minFillTimeMs?: number }
): EnquiryValidationResult {
  const errors: EnquiryValidationErrors = {};
  const nowMs = options?.nowMs ?? Date.now();
  const minFillTimeMs = options?.minFillTimeMs ?? 800;

  // Spam protection checks
  const honeypotTriggered = Boolean(input.website && input.website.trim().length > 0);
  const tooFast =
    typeof input.formLoadedAt === 'number' &&
    Number.isFinite(input.formLoadedAt) &&
    nowMs - input.formLoadedAt < minFillTimeMs;

  const isSpam = honeypotTriggered || tooFast;

  const fullName = (input.fullName ?? '').trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  const interestedIn = (input.interestedIn ?? '').trim();
  const isValidCategory = (ENQUIRY_CATEGORIES as readonly string[]).includes(interestedIn);
  if (!interestedIn || !isValidCategory) {
    errors.interestedIn = 'Please select the solution or enquiry type.';
  }

  const orgName = (input.organizationName ?? '').trim();
  if (isValidCategory && isBusinessEnquiry(interestedIn) && !orgName) {
    errors.organizationName = 'Organization or school name is required for business enquiries.';
  } else if (orgName.length > 150) {
    errors.organizationName = 'Organization name must be 150 characters or fewer.';
  }

  const phoneNumber = (input.phoneNumber ?? '').trim();
  if (!phoneNumber) {
    errors.phoneNumber = 'Please enter a valid phone number.';
  } else if (!isValidPhoneNumber(phoneNumber)) {
    errors.phoneNumber = 'Enter a 10 to 15 digit phone number (e.g., +91 98470 12345).';
  }

  const email = (input.email ?? '').trim();
  if (email && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const busCountRaw = (input.busCount ?? '').trim();
  if (busCountRaw) {
    if (!/^\d+$/.test(busCountRaw)) {
      errors.busCount = 'Please enter a whole number of buses.';
    } else {
      const parsedCount = Number.parseInt(busCountRaw, 10);
      if (parsedCount < 1 || parsedCount > 5000) {
        errors.busCount = 'Number of buses must be between 1 and 5000.';
      }
    }
  }

  const district = (input.district ?? '').trim();
  if (district.length > 80) {
    errors.district = 'District or location must be 80 characters or fewer.';
  }

  const message = (input.message ?? '').trim();
  if (message.length > 1500) {
    errors.message = 'Message must be 1500 characters or fewer.';
  }

  if (input.privacyConsent !== true) {
    errors.privacyConsent = 'Please agree to the privacy notice before submitting.';
  }

  return {
    valid: !isSpam && Object.keys(errors).length === 0,
    isSpam,
    errors,
  };
}

export function sanitizeEnquiryRecord(
  input: EnquiryFormInput,
  id: string,
  createdAt: string
): SanitizedEnquiryRecord {
  const busCountRaw = (input.busCount ?? '').trim();
  const parsedBusCount = busCountRaw ? Number.parseInt(busCountRaw, 10) : null;

  return {
    id,
    fullName: input.fullName.trim(),
    organizationName: input.organizationName.trim(),
    phoneNumber: input.phoneNumber.trim(),
    email: input.email.trim(),
    interestedIn: input.interestedIn.trim() as EnquiryCategory,
    busCount: parsedBusCount !== null && Number.isFinite(parsedBusCount) ? parsedBusCount : null,
    district: input.district.trim(),
    message: input.message.trim(),
    privacyConsent: true,
    createdAt,
  };
}
