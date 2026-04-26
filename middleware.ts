import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('auth-session')
  const pathname = request.nextUrl.pathname

  // Allow login page
  if (pathname === '/admin/login') {
    if (session) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
    return NextResponse.next()
  }

  // Protect all admin routes
  if (pathname.startsWith('/admin')) {
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  // Protect admin API routes (write operations)
  if (pathname.startsWith('/api/admin')) {
    const isWriteMethod = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)
    if (isWriteMethod && !session) {
      return NextResponse.json({ error: 'Неавторизованный доступ' }, { status: 401 })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/api/:path*'],
}
