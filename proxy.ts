import { type NextRequest, NextResponse } from 'next/server';

const AUTH_COOKIE = 'refresh_token';

const AUTH_ROUTES = ['/signin', '/signup'];

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function isOfficeRoute(pathname: string) {
  return pathname === '/office' || pathname.startsWith('/office/');
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAuthenticated = request.cookies.has(AUTH_COOKIE);

  if (isOfficeRoute(pathname) && !isAuthenticated) {
    const url = new URL('/signin', request.url);

    url.searchParams.set('next', `${pathname}${request.nextUrl.search}`);

    return NextResponse.redirect(url);
  }

  if (isAuthRoute(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL('/office', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/office/:path*', '/signin', '/signup'],
};
