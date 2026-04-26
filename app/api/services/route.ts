import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ services })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении услуг' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const service = await prisma.service.update({
      where: { id: body.id },
      data: {
        ...(body.name && { name: body.name }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.priceFrom !== undefined && { priceFrom: body.priceFrom }),
        ...(body.priceTo !== undefined && { priceTo: body.priceTo }),
        ...(body.icon !== undefined && { icon: body.icon }),
        ...(body.category && { category: body.category }),
        ...(body.isActive !== undefined && { isActive: body.isActive }),
      },
    })
    return NextResponse.json({ service })
  } catch {
    return NextResponse.json({ error: 'Ошибка при обновлении' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const service = await prisma.service.create({
      data: {
        name: body.name,
        description: body.description || null,
        priceFrom: body.priceFrom ? Number(body.priceFrom) : null,
        priceTo: body.priceTo ? Number(body.priceTo) : null,
        pricePerM2: body.pricePerM2 ? Number(body.pricePerM2) : null,
        icon: body.icon || null,
        category: body.category,
        isActive: body.isActive !== undefined ? body.isActive : true,
      },
    })
    return NextResponse.json({ service }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Ошибка при создании' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    if (!id) return NextResponse.json({ error: 'ID обязателен' }, { status: 400 })
    await prisma.service.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка при удалении' }, { status: 500 })
  }
}
