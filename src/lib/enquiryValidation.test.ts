import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEnquiryInput,
  sanitizeEnquiryRecord,
  isBusinessEnquiry,
  type EnquiryFormInput,
} from './enquiryValidation';

const baseValidInput: EnquiryFormInput = {
  fullName: 'Ananya Menon',
  organizationName: 'St. Marys Public School',
  phoneNumber: '+91 98470 12345',
  email: 'transport@stmarys.edu.in',
  interestedIn: 'School Transportation',
  busCount: '12',
  district: 'Ernakulam',
  message: 'Looking for live tracking for morning and evening routes.',
  privacyConsent: true,
  website: '',
  formLoadedAt: 1000,
};

test('accepts complete valid business enquiry', () => {
  const result = validateEnquiryInput(baseValidInput, { nowMs: 5000 });
  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.deepEqual(result.errors, {});
});

test('requires organization name only for business categories', () => {
  assert.equal(isBusinessEnquiry('School Transportation'), true);
  assert.equal(isBusinessEnquiry('Private Bus Transportation'), true);
  assert.equal(isBusinessEnquiry('Partnership'), true);
  assert.equal(isBusinessEnquiry('General Enquiry'), false);
  assert.equal(isBusinessEnquiry('Customer Support'), false);

  const missingOrgSchool = validateEnquiryInput(
    { ...baseValidInput, organizationName: '', interestedIn: 'School Transportation' },
    { nowMs: 5000 }
  );
  assert.equal(missingOrgSchool.valid, false);
  assert.ok(missingOrgSchool.errors.organizationName);

  const missingOrgGeneral = validateEnquiryInput(
    { ...baseValidInput, organizationName: '', interestedIn: 'General Enquiry' },
    { nowMs: 5000 }
  );
  assert.equal(missingOrgGeneral.valid, true);
});

test('validates required phone, consent, and optional email/busCount formats', () => {
  const invalidResult = validateEnquiryInput(
    {
      ...baseValidInput,
      fullName: 'A',
      phoneNumber: '12345',
      email: 'not-an-email',
      busCount: 'abc',
      privacyConsent: false,
    },
    { nowMs: 5000 }
  );
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.phoneNumber);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.busCount);
  assert.ok(invalidResult.errors.privacyConsent);
});

test('flags honeypot and ultra-fast automated submissions as spam', () => {
  const honeypotResult = validateEnquiryInput(
    { ...baseValidInput, website: 'https://spam.example.com' },
    { nowMs: 5000 }
  );
  assert.equal(honeypotResult.valid, false);
  assert.equal(honeypotResult.isSpam, true);

  const tooFastResult = validateEnquiryInput(baseValidInput, { nowMs: 1200, minFillTimeMs: 800 });
  assert.equal(tooFastResult.valid, false);
  assert.equal(tooFastResult.isSpam, true);
});

test('sanitizes trimmed values and numeric busCount', () => {
  const sanitized = sanitizeEnquiryRecord(
    {
      ...baseValidInput,
      fullName: '  Ananya Menon  ',
      busCount: ' 8 ',
      email: '',
    },
    'ENQ-1001',
    '2026-04-01T10:00:00.000Z'
  );
  assert.equal(sanitized.fullName, 'Ananya Menon');
  assert.equal(sanitized.busCount, 8);
  assert.equal(sanitized.email, '');
  assert.equal(sanitized.id, 'ENQ-1001');
});
