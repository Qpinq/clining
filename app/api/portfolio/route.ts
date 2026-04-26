import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const portfolio = await prisma.portfolio.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ portfolio })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении портфолио' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const portfolio = await prisma.portfolio.create({
      data: {
        title: body.title,
        description: body.description,
        beforeImage: body.beforeImage,
        afterImage: body.afterImage,
        category: body.category,
        area: body.area ? Number(body.area) : null,
        address: body.address || null,
        cleaningType: body.cleaningType || null,
      },
    })
    return NextResponse.json({ portfolio }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Ошибка при создании' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    if (!body.id) return NextResponse.json({ error: 'ID обязателен' }, { status: 400 })
    const portfolio = await prisma.portfolio.update({
      where: { id: body.id },
      data: {
        ...(body.title && { title: body.title }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.beforeImage && { beforeImage: body.beforeImage }),
        ...(body.afterImage && { afterImage: body.afterImage }),
        ...(body.category && { category: body.category }),
        ...(body.area !== undefined && { area: body.area ? Number(body.area) : null }),
        ...(body.address !== undefined && { address: body.address }),
        ...(body.cleaningType !== undefined && { cleaningType: body.cleaningType }),
      },
    })
    return NextResponse.json({ portfolio })
  } catch {
    return NextResponse.json({ error: 'Ошибка при обновлении' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'ID обязателен' }, { status: 400 })
    await prisma.portfolio.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка при удалении' }, { status: 500 })
  }
}
