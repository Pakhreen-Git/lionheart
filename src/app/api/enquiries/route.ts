import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { ENQUIRY_SERVICE_OPTIONS } from '@/data/siteData';
import { getWordPressEnquiriesEndpoint } from '@/lib/wordpress';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 32 * 1024;
const WORDPRESS_TIMEOUT_MS = 15_000;
const DUPLICATE_WINDOW_MS = 15_000;

const MAX_LENGTHS = {
  service: 100,
  name: 100,
  phone: 30,
  email: 160,
  area: 120,
  details: 2000,
  website: 200,
} as const;

const ALLOWED_SERVICES = new Set<string>(ENQUIRY_SERVICE_OPTIONS);

const globalForDedup = globalThis as unknown as {
  __lhEnquiryDedupSalt?: string;
  __lhInFlightSubmissions?: Set<string>;
  __lhRecentSubmissions?: Map<string, number>;
};

const DEDUP_SALT =
  globalForDedup.__lhEnquiryDedupSalt ??
  (globalForDedup.__lhEnquiryDedupSalt = crypto.randomBytes(16).toString('hex'));

const inFlightSubmissions =
  globalForDedup.__lhInFlightSubmissions ??
  (globalForDedup.__lhInFlightSubmissions = new Set<string>());

const recentSubmissions =
  globalForDedup.__lhRecentSubmissions ??
  (globalForDedup.__lhRecentSubmissions = new Map<string, number>());

function errorResponse(message: string, status: number) {
  return NextResponse.json(
    { ok: false, code: 'enquiry', message },
    {
      status,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

function readOptionalString(value: unknown): string | null {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  return value.trim();
}

function createSubmissionFingerprint(fields: {
  service: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  details: string;
}): string {
  const normalized = [
    fields.service.toLowerCase(),
    fields.name.toLowerCase(),
    fields.phone.replace(/\D/g, ''),
    fields.email.toLowerCase(),
    fields.area.toLowerCase(),
    fields.details.toLowerCase(),
  ].join('\u001f');

  return crypto
    .createHmac('sha256', DEDUP_SALT)
    .update(normalized)
    .digest('hex');
}

function pruneRecentSubmissions(now: number): void {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function extractSafeReference(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return null;
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.reference === 'string' && record.reference.trim()) {
    return record.reference.trim().slice(0, 64);
  }

  return null;
}

export async function POST(request: NextRequest) {
  const endpoint = getWordPressEnquiriesEndpoint();
  if (!endpoint) {
    return errorResponse(
      'Enquiry submissions are temporarily unavailable. Please call 0800 386 267.',
      503
    );
  }

  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return errorResponse(
      'We could not process your request. Please call 0800 386 267.',
      400
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return errorResponse(
      'Your enquiry is too large. Please shorten your message or call 0800 386 267.',
      413
    );
  }

  let parsedBody: Record<string, unknown>;
  try {
    const parsed = rawText ? JSON.parse(rawText) : null;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return errorResponse(
        'Invalid request payload. Please try again or call 0800 386 267.',
        400
      );
    }
    parsedBody = parsed as Record<string, unknown>;
  } catch {
    return errorResponse(
      'Invalid request payload. Please try again or call 0800 386 267.',
      400
    );
  }

  const website = readOptionalString(parsedBody.website);
  if (website === null || website.length > 0) {
    return errorResponse(
      'We could not process your request. Please call 0800 386 267.',
      400
    );
  }

  const service = readOptionalString(parsedBody.service);
  const name = readOptionalString(parsedBody.name ?? parsedBody.person);
  const phone = readOptionalString(parsedBody.phone);
  const email = readOptionalString(parsedBody.email);
  const area = readOptionalString(parsedBody.area);
  const details = readOptionalString(parsedBody.details);

  if (
    service === null ||
    name === null ||
    phone === null ||
    email === null ||
    area === null ||
    details === null
  ) {
    return errorResponse(
      'Please check your enquiry details and try again.',
      400
    );
  }

  if (!service || service.length > MAX_LENGTHS.service || !ALLOWED_SERVICES.has(service)) {
    return errorResponse('Please select a valid service option.', 400);
  }

  if (!name) {
    return errorResponse('Please enter your name.', 400);
  }
  if (name.length > MAX_LENGTHS.name) {
    return errorResponse('Name must be 100 characters or fewer.', 400);
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (
    !phone ||
    phone.length > MAX_LENGTHS.phone ||
    !/^[+0-9() .-]+$/.test(phone) ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    return errorResponse('Enter a valid phone number with 7 to 15 digits.', 400);
  }

  if (email) {
    if (
      email.length > MAX_LENGTHS.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return errorResponse(
        'Enter a valid email address or leave it blank.',
        400
      );
    }
  }

  if (area.length > MAX_LENGTHS.area) {
    return errorResponse('Suburb or city must be 120 characters or fewer.', 400);
  }

  if (!details) {
    return errorResponse('Please briefly describe what you need.', 400);
  }
  if (details.length > MAX_LENGTHS.details) {
    return errorResponse(
      'Please keep your enquiry details to 2,000 characters or fewer.',
      400
    );
  }

  const now = Date.now();
  pruneRecentSubmissions(now);

  const fingerprint = createSubmissionFingerprint({
    service,
    name,
    phone,
    email,
    area,
    details,
  });

  if (
    inFlightSubmissions.has(fingerprint) ||
    recentSubmissions.has(fingerprint)
  ) {
    return errorResponse(
      'This enquiry was already submitted. Please wait a moment or call 0800 386 267.',
      409
    );
  }

  inFlightSubmissions.add(fingerprint);

  try {
    const wpResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        service,
        name,
        phone,
        email,
        area,
        details,
        website: '',
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(WORDPRESS_TIMEOUT_MS),
    });

    const wpPayload = await wpResponse.json().catch(() => null);

    if (!wpResponse.ok) {
      if (wpResponse.status === 429) {
        return errorResponse(
          'Too many enquiries sent recently. Please wait a few minutes or call 0800 386 267.',
          429
        );
      }
      if (wpResponse.status === 400 || wpResponse.status === 422) {
        return errorResponse(
          'Please check your enquiry details and try again, or call 0800 386 267.',
          400
        );
      }
      return errorResponse(
        'We could not submit your enquiry right now. Please try again or call 0800 386 267.',
        502
      );
    }

    recentSubmissions.set(fingerprint, Date.now());

    return NextResponse.json(
      {
        ok: true,
        reference: extractSafeReference(wpPayload),
      },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === 'TimeoutError' || error.name === 'AbortError');

    return errorResponse(
      isTimeout
        ? 'The enquiry request timed out. Please try again or call 0800 386 267.'
        : 'We could not submit your enquiry right now. Please try again or call 0800 386 267.',
      isTimeout ? 504 : 502
    );
  } finally {
    inFlightSubmissions.delete(fingerprint);
  }
}
