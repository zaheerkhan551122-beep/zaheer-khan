import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatEventDateDisplay,
  hasValidationErrors,
  resolveWhatsAppNumber,
  sanitizeWhatsAppNumber,
  validateLeadForm,
} from './whatsapp';

test('validateLeadForm flags empty required fields while keeping eventDate optional', () => {
  const errors = validateLeadForm({
    name: '',
    phone: '',
    eventDate: '',
    location: '',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.equal(errors.eventDate, undefined);
  assert.ok(errors.location);
});

test('validateLeadForm rejects short phone numbers and invalid non-empty dates', () => {
  const errors = validateLeadForm({
    name: 'Ayesha',
    phone: '12345',
    eventDate: '2026-02-30',
    location: 'Lahore',
  });
  assert.equal(errors.name, undefined);
  assert.ok(errors.phone);
  assert.ok(errors.eventDate);
  assert.equal(errors.location, undefined);
});

test('validateLeadForm passes when optional eventDate is omitted', () => {
  const errors = validateLeadForm({
    name: 'Ayesha Khan',
    phone: '+92 300 1234567',
    eventDate: '',
    location: 'Gulberg, Lahore',
  });
  assert.equal(hasValidationErrors(errors), false);
  assert.match(
    buildWhatsAppMessage({
      name: 'Ayesha Khan',
      phone: '+92 300 1234567',
      eventDate: '',
      location: 'Gulberg, Lahore',
    }),
    /Event Ki Tareekh: Abhi Tay Nahi/,
  );
});

test('validateLeadForm passes with all 4 answers filled', () => {
  const errors = validateLeadForm({
    name: 'Ayesha Khan',
    phone: '+92 300 1234567',
    eventDate: '2026-12-20',
    location: 'Gulberg, Lahore',
  });
  assert.equal(hasValidationErrors(errors), false);
});

test('formatEventDateDisplay formats ISO date without timezone drift', () => {
  assert.equal(formatEventDateDisplay('2026-12-20'), '20 Dec 2026');
  assert.equal(formatEventDateDisplay('2027-01-05'), '5 Jan 2027');
});

test('sanitizeWhatsAppNumber strips non-digits and checks length bounds', () => {
  assert.equal(sanitizeWhatsAppNumber('+92 (321) 555-0199'), '923215550199');
  assert.equal(sanitizeWhatsAppNumber('12345'), '');
  assert.equal(sanitizeWhatsAppNumber(null), '');
});

test('resolveWhatsAppNumber prefers query param over env and default', () => {
  assert.equal(
    resolveWhatsAppNumber('?wa=%2B923219876543', '923001112223'),
    '923219876543',
  );
  assert.equal(resolveWhatsAppNumber('', '923001112223'), '923001112223');
  assert.equal(resolveWhatsAppNumber('', ''), DEFAULT_WHATSAPP_NUMBER);
});

test('buildWhatsAppUrl constructs a valid wa.me link with encoded Roman Urdu 4 questions', () => {
  const lead = {
    name: 'Bilal Ahmed',
    phone: '0300 9876543',
    eventDate: '2026-12-25',
    location: 'DHA Phase 6, Karachi',
  };
  const message = buildWhatsAppMessage(lead);
  assert.match(message, /Noor Lights and Decorating/);
  assert.match(message, /Naam: Bilal Ahmed/);
  assert.match(message, /Phone: 0300 9876543/);
  assert.match(message, /Event Ki Tareekh: 25 Dec 2026/);
  assert.match(message, /Jagah: DHA Phase 6, Karachi/);

  const url = buildWhatsAppUrl(lead, '+92 321 0001112');
  assert.ok(url.startsWith('https://wa.me/923210001112?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, message);
});
