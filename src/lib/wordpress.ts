const ENQUIRIES_API_PATH = '/wp-json/lionheart/v1/enquiries';

function parseTrustedHttpsUrl(rawValue: string | undefined): URL | null {
  const trimmed = rawValue?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.username || parsed.password) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getWordPressEnquiriesEndpoint(): string | null {
  const baseUrl = parseTrustedHttpsUrl(process.env.WORDPRESS_API_URL);
  if (!baseUrl) return null;

  const basePath = baseUrl.pathname.replace(/\/+$/, '');
  return `${baseUrl.origin}${basePath}${ENQUIRIES_API_PATH}`;
}

export function getWordPressAdminUrl(): string | null {
  const adminUrl = parseTrustedHttpsUrl(process.env.WORDPRESS_ADMIN_URL);
  if (!adminUrl) return null;

  return adminUrl.toString();
}
