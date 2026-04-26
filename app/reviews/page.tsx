'use client'

import { useState, useEffect } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/form'
import { StarRating } from '@/components/ui/stars'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Filter, Send, LoaderCircle, Star } from 'lucide-react'

interface Review {
  id: string
  name: string
  text: string
  rating: number
  createdAt: string
}

const ratingFilters = [
  { id: 'all', label: 'Все' },
  { id: '5', label: '5 звёзд' },
  { id: '4', label: '4+ звёзд' },
  { id: '3', label: '3+ звёзд' },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [ratingFilter, setRatingFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [submitForm, setSubmitForm] = useState({ name: '', text: '', rating: 5 })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = reviews.filter((review) => {
    if (ratingFilter === 'all') return true
    const minRating = parseInt(ratingFilter)
    return review.rating >= minRating
  })

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!submitForm.name.trim() || !submitForm.text.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitForm),
      })
      if (res.ok) {
        setSubmitted(true)
        setSubmitForm({ name: '', text: '', rating: 5 })
        setTimeout(() => {
          setSubmitted(false)
          setShowForm(false)
        }, 3000)
      }
    } catch {
      alert('Ошибка при отправке отзыва')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="flex items-center justify-center py-20"><LoaderCircle className="w-12 h-12 animate-spin text-primary" /></div>

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>Отзывы клиентов</SectionTitle>
        <SectionSubtitle>
          Реальные отзывы от наших довольных клиентов
        </SectionSubtitle>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted" />
            {ratingFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setRatingFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  ratingFilter === filter.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-muted-light text-muted hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary inline-flex gap-2 text-sm">
            <Star className="w-4 h-4" />
            Оставить отзыв
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8"
            >
              <Card className="p-6 max-w-xl mx-auto">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-success" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2">Спасибо за отзыв!</h4>
                    <p className="text-muted text-sm">Он появится после модерации</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <h3 className="text-lg font-semibold">Ваш отзыв</h3>
                    <div>
                      <Label>Имя *</Label>
                      <Input
                        required
                        value={submitForm.name}
                        onChange={(e) => setSubmitForm({ ...submitForm, name: e.target.value })}
                        placeholder="Ваше имя"
                      />
                    </div>
                    <div>
                      <Label>Оценка</Label>
                      <div className="flex gap-1 mt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setSubmitForm({ ...submitForm, rating: star })}
                            className="p-1"
                          >
                            <Star className={`w-6 h-6 ${star <= submitForm.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Отзыв *</Label>
                      <Textarea
                        required
                        value={submitForm.text}
                        onChange={(e) => setSubmitForm({ ...submitForm, text: e.target.value })}
                        placeholder="Расскажите о вашем опыте..."
                        rows={4}
                      />
                    </div>
                    <div className="flex gap-3">
                      <button type="submit" className="btn-primary flex-1" disabled={submitting}>
                        {submitting ? <LoaderCircle className="w-4 h-4 animate-spin" /> : 'Отправить'}
                      </button>
                      <button type="button" onClick={() => setShowForm(false)} className="btn-outline flex-1">Отмена</button>
                    </div>
                  </form>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div key={ratingFilter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card>
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-foreground mb-4 line-clamp-4">{review.text}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-muted">{review.createdAt}</p>
                  </div>
                  <StarRating rating={review.rating} size={16} />
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted text-lg">Отзывов с таким фильтром не найдено</p>
          </div>
        )}
      </div>
    </Section>
  )
}
