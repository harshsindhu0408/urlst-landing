import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const hasAuthToken = 
    request.cookies.has('accessToken') || 
    request.cookies.has('auth_token') ||
    request.cookies.has('token') ||
    request.cookies.has('a_token');

  // If user is authenticated and trying to access the landing page, redirect to app
  if (hasAuthToken && request.nextUrl.pathname === '/') {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.urlst.in';
    return NextResponse.redirect(new URL(appUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/',
};
