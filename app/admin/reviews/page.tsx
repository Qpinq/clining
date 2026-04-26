'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, Quote } from 'lucide-react'
import { StarRating } from '@/components/ui/stars'

interface Review {
  id: string
  name: string
  text: string
  rating: number
  image: string | null
  isPublished: boolean
  createdAt: string
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/reviews?all=true')
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const togglePublished = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isPublished: !currentStatus }),
      })
      if (res.ok) {
        setReviews((prev) =>
          prev.map((r) => (r.id === id ? { ...r, isPublished: !currentStatus } : r))
        )
      }
    } catch {
      alert('Ошибка при обновлении')
    }
  }

  if (loading) return <div className="p-8 text-center text-muted">Загрузка...</div>

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Отзывы</h1>
        <p className="text-muted">Модерация отзывов клиентов</p>
      </div>

      {reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-16 text-center">
          <p className="text-muted">Отзывов пока нет</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl border border-border p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{review.name}</h3>
                    <StarRating rating={review.rating} size={14} />
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${review.isPublished ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                      {review.isPublished ? 'Опубликован' : 'На модерации'}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-muted text-sm">
                    <Quote className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary/30" />
                    <p>{review.text}</p>
                  </div>
                  <p className="text-xs text-muted mt-2">{new Date(review.createdAt).toLocaleDateString('ru-RU')}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => togglePublished(review.id, review.isPublished)}
                    className={`p-2 rounded-lg transition-colors ${review.isPublished ? 'hover:bg-warning/10 text-warning' : 'hover:bg-success/10 text-success'}`}
                    title={review.isPublished ? 'Скрыть' : 'Опубликовать'}
                  >
                    {review.isPublished ? <XCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
