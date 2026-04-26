import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = searchParams.get('page')

    const where = page ? { page } : {}
    const pageContent = await prisma.pageContent.findMany({
      where,
      orderBy: { page: 'asc' },
    })
    return NextResponse.json({ pageContent })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении контента' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { page, section, key, value, type } = body

    if (!page || !section || !key) {
      return NextResponse.json({ error: 'page, section и key обязательны' }, { status: 400 })
    }

    const pageContent = await prisma.pageContent.upsert({
      where: {
        page_section_key: { page, section, key },
      },
      update: {
        ...(value !== undefined && { value }),
        ...(type !== undefined && { type }),
      },
      create: {
        page,
        section,
        key,
        value: value || '',
        type: type || 'text',
      },
    })
    return NextResponse.json({ pageContent })
  } catch {
    return NextResponse.json({ error: 'Ошибка при обновлении контента' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { page, section, key, value, type } = body

    if (!page || !section || !key) {
      return NextResponse.json({ error: 'page, section и key обязательны' }, { status: 400 })
    }

    const pageContent = await prisma.pageContent.create({
      data: {
        page,
        section,
        key,
        value: value || '',
        type: type || 'text',
      },
    })
    return NextResponse.json({ pageContent }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Ошибка при создании контента' }, { status: 500 })
  }
}
