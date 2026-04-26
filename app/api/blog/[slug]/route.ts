import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { blogPostSchema, validateSchema } from '@/lib/validation'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    const post = await prisma.blogPost.findUnique({
      where: { slug },
    })

    if (!post) {
      return NextResponse.json({ error: 'Статья не найдена' }, { status: 404 })
    }

    return NextResponse.json({ post })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении статьи' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params
    const body = await request.json()
    
    const existingPost = await prisma.blogPost.findUnique({ where: { slug } })
    if (!existingPost) {
      return NextResponse.json({ error: 'Статья не найдена' }, { status: 404 })
    }

    const validation = validateSchema(blogPostSchema.partial(), body)
    if (!validation.success) {
      return NextResponse.json({ error: validation.errors.join(', ') }, { status: 400 })
    }

    const post = await prisma.blogPost.update({
      where: { slug },
      data: validation.data,
    })

    return NextResponse.json({ post })
  } catch (error) {
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return NextResponse.json({ error: 'Статья с таким slug уже существует' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Ошибка при обновлении статьи' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params

    await prisma.blogPost.delete({
      where: { slug },
    })

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Ошибка при удалении статьи' }, { status: 500 })
  }
}
