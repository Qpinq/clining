import { NextRequest, NextResponse } from 'next/server'

export interface SessionData {
  id: string
  email: string
  role: string
}

export function getSession(request: NextRequest): SessionData | null {
  const sessionCookie = request.cookies.get('auth-session')
  if (!sessionCookie) return null

  try {
    return JSON.parse(sessionCookie.value) as SessionData
  } catch {
    return null
  }
}

export function requireAuth(request: NextRequest): NextResponse | null {
  const session = getSession(request)
  if (!session) {
    return NextResponse.json({ error: 'Неавторизованный доступ' }, { status: 401 })
  }
  return null
}
