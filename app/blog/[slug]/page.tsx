import { Section, SectionTitle } from '@/components/ui/section'
import { BLOG_POSTS } from '@/lib/constants'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar } from 'lucide-react'
import Image from 'next/image'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  coverImage: string | null
  category: string
  author: string | null
  isPublished: boolean
  createdAt: string
}

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/blog/${slug}`, {
      cache: 'no-store',
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.post || null
  } catch {
    return null
  }
}

function renderContent(content: string) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let listItems: string[] = []
  let tableLines: string[] = []
  let key = 0

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++} className="list-disc pl-6 space-y-1 mb-4 text-muted">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item.replace(/^- /, ''))}</li>
          ))}
        </ul>
      )
      listItems = []
    }
  }

  const flushTable = () => {
    if (tableLines.length > 1) {
      const headerCells = tableLines[0].split('|').filter(c => c.trim())
      const dataRows = tableLines.slice(2).filter(l => !l.startsWith('|-'))
      elements.push(
        <div key={key++} className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {headerCells.map((cell, i) => (
                  <th key={i} className="text-left py-2 px-3 font-semibold">{cell.trim()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dataRows.map((row, ri) => {
                const cells = row.split('|').filter(c => c.trim())
                return (
                  <tr key={ri} className="border-b border-border/50">
                    {cells.map((cell, ci) => (
                      <td key={ci} className="py-2 px-3 text-muted">{cell.trim()}</td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )
      tableLines = []
    }
  }

  const renderInline = (text: string): React.ReactNode => {
    const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-foreground">{part.slice(2, -2)}</strong>
      }
      const linkMatch = part.match(/\[([^\]]+)\]\(([^)]+)\)/)
      if (linkMatch) {
        return (
          <Link key={i} href={linkMatch[2]} className="text-primary hover:underline">
            {linkMatch[1]}
          </Link>
        )
      }
      return <span key={i}>{part}</span>
    })
  }

  for (const line of lines) {
    const trimmed = line.trim()

    if (trimmed === '') {
      flushList()
      flushTable()
      continue
    }

    if (trimmed.startsWith('- ')) {
      flushTable()
      listItems.push(trimmed)
      continue
    }

    flushList()

    if (trimmed.startsWith('|')) {
      tableLines.push(trimmed)
      continue
    }

    flushTable()

    if (trimmed.startsWith('## ')) {
      elements.push(<h2 key={key++} className="text-xl font-bold mt-8 mb-4">{trimmed.slice(3)}</h2>)
    } else if (trimmed.startsWith('### ')) {
      elements.push(<h3 key={key++} className="text-lg font-semibold mt-6 mb-3">{trimmed.slice(4)}</h3>)
    } else if (trimmed.startsWith('> ')) {
      elements.push(
        <blockquote key={key++} className="border-l-4 border-primary pl-4 py-2 my-4 bg-primary/5 rounded-r-lg text-muted italic">
          {renderInline(trimmed.slice(2))}
        </blockquote>
      )
    } else {
      elements.push(
        <p key={key++} className="text-muted leading-relaxed mb-4">
          {renderInline(trimmed)}
        </p>
      )
    }
  }

  flushList()
  flushTable()

  return elements
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const dbPost = await getPost(slug)

  if (!dbPost) {
    const fallback = BLOG_POSTS.find((p) => p.slug === slug)
    if (!fallback) notFound()

    return (
      <Section>
        <div className="container-custom max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Назад к блогу
          </Link>

          <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
            <Image src={fallback.image} alt={fallback.title} fill className="object-cover" />
          </div>

          <div className="flex items-center gap-2 text-sm text-muted mb-4">
            <Calendar className="w-4 h-4" />
            {fallback.date}
          </div>

          <SectionTitle>{fallback.title}</SectionTitle>

          <div className="mt-8">
            {renderContent(fallback.content)}
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Все статьи блога
            </Link>
          </div>
        </div>
      </Section>
    )
  }

  return (
    <Section>
      <div className="container-custom max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Назад к блогу
        </Link>

        {dbPost.coverImage && (
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
            <Image src={dbPost.coverImage} alt={dbPost.title} fill className="object-cover" />
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-muted mb-4">
          <Calendar className="w-4 h-4" />
          {new Date(dbPost.createdAt).toLocaleDateString('ru-RU')}
        </div>

        <SectionTitle>{dbPost.title}</SectionTitle>

        <div className="mt-8">
          {renderContent(dbPost.content)}
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Все статьи блога
          </Link>
        </div>
      </div>
    </Section>
  )
}
