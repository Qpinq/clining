'use client'

import { useState, useEffect } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { BLOG_POSTS } from '@/lib/constants'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import Image from 'next/image'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  coverImage: string | null
  category: string
  author: string | null
  isPublished: boolean
  createdAt: string
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/blog?published=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.posts && data.posts.length > 0) {
          setPosts(data.posts)
        } else {
          const fallback = BLOG_POSTS.map((p) => ({
            id: p.id,
            title: p.title,
            slug: p.slug,
            excerpt: p.excerpt,
            coverImage: p.image,
            category: 'general',
            author: 'CleanPro',
            isPublished: true,
            createdAt: p.date,
          }))
          setPosts(fallback)
        }
        setLoading(false)
      })
      .catch(() => {
        const fallback = BLOG_POSTS.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          excerpt: p.excerpt,
          coverImage: p.image,
          category: 'general',
          author: 'CleanPro',
          isPublished: true,
          createdAt: p.date,
        }))
        setPosts(fallback)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <Section>
        <div className="container-custom text-center text-muted py-16">Загрузка...</div>
      </Section>
    )
  }

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>Блог</SectionTitle>
        <SectionSubtitle>
          Полезные статьи и советы по уборке
        </SectionSubtitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.id} hover={false} className="overflow-hidden p-0 group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-video overflow-hidden bg-muted-light">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <span className="text-4xl">📝</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted mb-3">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.createdAt).toLocaleDateString('ru-RU')}
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Читать далее
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  )
}
