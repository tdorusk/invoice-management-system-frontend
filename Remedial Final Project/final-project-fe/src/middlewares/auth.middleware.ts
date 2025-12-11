import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function authMiddleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;


  const token = request.cookies.get('token')?.value;

  console.log('Auth Middleware - Checking:', pathname);
  console.log('Token present:', !!token);


  if (!token) {
    console.log('No token - Redirecting to login');

    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname + search);

    return NextResponse.redirect(loginUrl);
  }

  console.log('Token found - Access granted');
  return NextResponse.next();
}
