import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { debug } from '@sitecore-jss/sitecore-jss-nextjs/middleware';
import * as plugins from 'temp/middleware-plugins';

export interface MiddlewarePlugin {
  order: number;
  exec(req: NextRequest, res?: NextResponse): Promise<NextResponse>;
}

export default async function middleware(req: NextRequest): Promise<NextResponse> {
  const response = NextResponse.next();

  debug.common('next middleware start');

  const start = Date.now();

  const finalRes = await (Object.values(plugins) as MiddlewarePlugin[])
    .sort((p1, p2) => p1.order - p2.order)
    .reduce((p, plugin) => p.then((res) => plugin.exec(req, res)), Promise.resolve(response));

  debug.common('next middleware end in %dms', Date.now() - start);

  return finalRes;
}
