import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const review = await prisma.review.create({
      data: {
        name: body.name,
        text: body.text,
        rating: body.rating,
        image: body.image,
        isPublished: false,
      },
    })

    return NextResponse.json({ success: true, review }, { status: 201 })
  } catch (error) {
    console.error('Review creation error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании отзыва' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const all = searchParams.get('all') === 'true'
    
    const reviews = await prisma.review.findMany({
      where: all ? undefined : { isPublished: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ reviews })
  } catch (error) {
    console.error('Reviews fetch error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении отзывов' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    
    const review = await prisma.review.update({
      where: { id: body.id },
      data: {
        ...(body.isPublished !== undefined && { isPublished: body.isPublished }),
        ...(body.name && { name: body.name }),
        ...(body.text && { text: body.text }),
        ...(body.rating && { rating: body.rating }),
      },
    })

    return NextResponse.json({ review })
  } catch (error) {
    console.error('Review update error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обновлении отзыва' },
      { status: 500 }
    )
  }
}
