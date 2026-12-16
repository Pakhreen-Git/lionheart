import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 32 * 1024; // 32kb (matches express.json({ limit: '32kb' }))

const ALLOWED_SERVICES = new Set([
  'Protection',
  'Recovery',
  'Investigations',
  'Executive transport',
  'General enquiry',
]);

// Ephemeral per-boot salt for hashing client IP addresses (matches Lionheart Privacy Policy)
const globalForRateLimit = globalThis as unknown as {
  __lhRateLimitSalt?: string;
  __lhIpHits?: Map<string, number[]>;
};

const RATE_LIMIT_SALT =
  globalForRateLimit.__lhRateLimitSalt ??
  (globalForRateLimit.__lhRateLimitSalt = crypto.randomBytes(16).toString('hex'));

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_MAX_REQUESTS = 5;
const ipHits =
  globalForRateLimit.__lhIpHits ??
  (globalForRateLimit.__lhIpHits = new Map<string, number[]>());

function hashIp(ip: string): string {
  return crypto
    .createHmac('sha256', RATE_LIMIT_SALT)
    .update(ip)
    .digest('hex')
    .slice(0, 16);
}

function isRateLimited(ipHash: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ipHash) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ipHash, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ipHash, recent);
  return false;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function generateReference(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `LH-${y}${m}${d}-${token}`;
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

export async function POST(request: NextRequest) {
  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'We could not process your request. Please call 0800 386 267.',
      },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Your enquiry is too large. Please shorten your message or call 0800 386 267.',
      },
      { status: 413 }
    );
  }

  let parsedBody: Record<string, unknown> = {};
  try {
    const parsed = rawText ? JSON.parse(rawText) : {};
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      parsedBody = parsed as Record<string, unknown>;
    }
  } catch {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Invalid request payload. Please try again or call 0800 386 267.',
      },
      { status: 400 }
    );
  }

  // Honeypot spam trap (field name "website" matches original form)
  const honeypot = sanitizeString(parsedBody.website, 200);
  if (honeypot.length > 0) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'We could not process your request. Please call 0800 386 267.',
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  const ipHash = hashIp(clientIp);
  if (isRateLimited(ipHash)) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message:
          'Too many enquiries sent recently. Please wait a few minutes or call 0800 386 267.',
      },
      { status: 429 }
    );
  }

  const serviceRaw = sanitizeString(parsedBody.service, 60);
  const service = ALLOWED_SERVICES.has(serviceRaw) ? serviceRaw : 'General enquiry';
  const person = sanitizeString(parsedBody.person, 100);
  const phone = sanitizeString(parsedBody.phone, 30);
  const email = sanitizeString(parsedBody.email, 160);
  const area = sanitizeString(parsedBody.area, 120);
  const details = sanitizeString(parsedBody.details, 2000);

  if (!person) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Please enter your name.',
      },
      { status: 400 }
    );
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (
    !phone ||
    !/^[+0-9() .-]+$/.test(phone) ||
    digitsOnly.length < 7 ||
    digitsOnly.length > 15
  ) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Enter a valid phone number with 7 to 15 digits.',
      },
      { status: 400 }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Enter a valid email address or leave it blank.',
      },
      { status: 400 }
    );
  }

  if (!details) {
    return NextResponse.json(
      {
        code: 'enquiry',
        message: 'Please briefly describe what you need.',
      },
      { status: 400 }
    );
  }

  const reference = generateReference();
  const record = {
    reference,
    receivedAt: new Date().toISOString(),
    service,
    person,
    phone,
    email: email || null,
    area: area || null,
    details,
    ipHash,
  };

  const dataDir = process.env.VERCEL
    ? path.resolve(os.tmpdir(), 'lionheart-data')
    : path.resolve(process.cwd(), 'data');
  const enquiriesFile = path.resolve(dataDir, 'enquiries.jsonl');

  try {
    // Ensure path confinement inside workspace data directory
    if (!enquiriesFile.startsWith(dataDir + path.sep)) {
      throw new Error('Invalid storage path');
    }
    fs.mkdirSync(dataDir, { recursive: true });
    fs.appendFileSync(enquiriesFile, JSON.stringify(record) + '\n', {
      encoding: 'utf8',
      mode: 0o600,
    });
  } catch {
    return NextResponse.json(
      {
        code: 'enquiry',
        message:
          'We could not save your enquiry right now. Please try again or call 0800 386 267.',
      },
      { status: 500 }
    );
  }

  // Optional server-side notification webhook (if configured via server environment)
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: record.reference,
        receivedAt: record.receivedAt,
        service: record.service,
        person: record.person,
        phone: record.phone,
        email: record.email,
        area: record.area,
        details: record.details,
        notifyEmail: process.env.ENQUIRY_NOTIFY_EMAIL || 'info@lionheartgroup.nz',
      }),
      signal: AbortSignal.timeout(5000),
    }).catch(() => {
      // Non-blocking notification failure; enquiry is already persisted
    });
  }

  return NextResponse.json({ reference }, { status: 200 });
}
