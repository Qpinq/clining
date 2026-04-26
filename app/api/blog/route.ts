import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { blogPostSchema, validateSchema } from '@/lib/validation'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const published = searchParams.get('published')

    const where: Record<string, unknown> = {}
    if (category) where.category = category
    if (published === 'true') where.isPublished = true

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ posts })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении статей' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateSchema(blogPostSchema, body)

    if (!validation.success) {
      return NextResponse.json({ error: validation.errors.join(', ') }, { status: 400 })
    }

    const post = await prisma.blogPost.create({
      data: validation.data,
    })
    return NextResponse.json({ post }, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return NextResponse.json({ error: 'Статья с таким slug уже существует' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Ошибка при создании статьи' }, { status: 500 })
  }
}
