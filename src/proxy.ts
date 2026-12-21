import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Host-based routing: in production, each registered domain serves its own
 * house from this one deployable. In review, the houses are reached by path.
 */
const HOST_MAP: Record<string, string> = {
  'transithospitality.eu': '/eu',
  'www.transithospitality.eu': '/eu',
  'transithospitality.in': '/in',
  'www.transithospitality.in': '/in',
  'transithospitality.asia': '/asia',
  'www.transithospitality.asia': '/asia',
  'transithospitality.co.in': '/co-in',
  'www.transithospitality.co.in': '/co-in',
};

export function proxy(req: NextRequest) {
  const rawHost = (req.headers.get('host') || '').split(':')[0].toLowerCase();
  const prefix = HOST_MAP[rawHost];
  if (!prefix) return NextResponse.next();

  const url = req.nextUrl.clone();
  const path = url.pathname;
  if (path === '/' || path === '') {
    url.pathname = prefix;
    return NextResponse.rewrite(url);
  }
  if (!path.startsWith(`${prefix}/`)) {
    url.pathname = prefix + path;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)'],
};
