import type { NextRequest } from 'next/server';
import middleware from 'lib/middleware';

export default async function proxy(req: NextRequest) {
  return middleware(req);
}

export const config = {
  matcher: [
    '/',
    '/((?!api/|_next/|healthz|sitecore/api/|-/|assets/|icons/|images/|favicon.svg).*)',
  ],
};
