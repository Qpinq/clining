import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await prisma.pageContent.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка при удалении контента' }, { status: 500 })
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { value, type } = body

    const pageContent = await prisma.pageContent.update({
      where: { id },
      data: {
        ...(value !== undefined && { value }),
        ...(type !== undefined && { type }),
      },
    })

    return NextResponse.json({ pageContent })
  } catch {
    return NextResponse.json({ error: 'Ошибка при обновлении контента' }, { status: 500 })
  }
}
