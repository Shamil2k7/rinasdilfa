import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Rewrite /rinas-dilfa-static/_next/... to this project's basePath chunks
  if (pathname.startsWith('/rinas-dilfa-static/_next/')) {
    const newPath = pathname.replace(
      '/rinas-dilfa-static/_next/',
      '/rinas-dilfa/_next/'
    );
    return NextResponse.rewrite(new URL(newPath, request.url));
  }

  // Rewrite /rinas-dilfa-static/... to this project's basePath public assets
  if (pathname.startsWith('/rinas-dilfa-static/')) {
    const newPath = pathname.replace('/rinas-dilfa-static/', '/rinas-dilfa/');
    return NextResponse.rewrite(new URL(newPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/rinas-dilfa-static/:path*'],
};
