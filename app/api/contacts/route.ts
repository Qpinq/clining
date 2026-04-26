import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { contactMessageSchema, validateSchema } from '@/lib/validation'

export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ messages })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении сообщений' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateSchema(contactMessageSchema, body)

    if (!validation.success) {
      return NextResponse.json({ error: validation.errors.join(', ') }, { status: 400 })
    }

    const message = await prisma.contactMessage.create({
      data: validation.data,
    })

    return NextResponse.json({ success: true, message }, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return NextResponse.json({ error: 'Дубликат данных' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Ошибка при отправке' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID обязателен' }, { status: 400 })
    }

    await prisma.contactMessage.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка при удалении' }, { status: 500 })
  }
}
