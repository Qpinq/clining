'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { REVIEWS_DATA } from '@/lib/constants'
import { StarRating } from '@/components/ui/stars'

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const visibleReviews = 3

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS_DATA.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length)
  }

  return (
    <section className="section-padding bg-muted-light/50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Отзывы наших клиентов</h2>
          <p className="text-body max-w-2xl mx-auto">
            Более 5000 довольных клиентов рекомендуют CleanPro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <AnimatePresence mode="wait">
            {REVIEWS_DATA.slice(currentIndex, currentIndex + visibleReviews).map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-border"
              >
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-foreground mb-4 line-clamp-4">{review.text}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-muted">{review.createdAt}</p>
                  </div>
                  <StarRating rating={review.rating} size={16} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mt-8">
          <a href="/reviews" className="btn-secondary inline-flex gap-2">
            Все отзывы
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
