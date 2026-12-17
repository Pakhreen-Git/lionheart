import { NextResponse } from 'next/server';
import { getWordPressAdminUrl } from '@/lib/wordpress';

export const dynamic = 'force-dynamic';

export async function GET() {
  const adminUrl = getWordPressAdminUrl();

  if (!adminUrl) {
    return NextResponse.json(
      { message: 'Client login is temporarily unavailable.' },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }

  return NextResponse.redirect(adminUrl, {
    status: 302,
    headers: { 'Cache-Control': 'no-store' },
  });
}
