'use client'

import { useState, useEffect } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { PORTFOLIO_DATA } from '@/lib/constants'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Maximize2, LoaderCircle } from 'lucide-react'
import Image from 'next/image'

interface PortfolioItem {
  id: string
  title: string
  description: string | null
  beforeImage: string
  afterImage: string
  category: string
  area: number | null
  address: string | null
  cleaningType: string | null
}

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'apartment', label: 'Квартиры' },
  { id: 'office', label: 'Офисы' },
  { id: 'house', label: 'Дома' },
  { id: 'restaurant', label: 'Рестораны' },
]

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        if (data.portfolio && data.portfolio.length > 0) {
          setItems(data.portfolio)
        } else {
          setItems(PORTFOLIO_DATA as unknown as PortfolioItem[])
        }
        setLoading(false)
      })
      .catch(() => {
        setItems(PORTFOLIO_DATA as unknown as PortfolioItem[])
        setLoading(false)
      })
  }, [])

  const filtered = activeCategory === 'all'
    ? items
    : items.filter((item) => item.category === activeCategory)

  if (loading) return <div className="flex items-center justify-center py-20"><LoaderCircle className="w-12 h-12 animate-spin text-primary" /></div>

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>Портфолио</SectionTitle>
        <SectionSubtitle>
          Примеры наших работ: до и после уборки
        </SectionSubtitle>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-muted-light text-muted hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover={false} className="overflow-hidden p-0 group cursor-pointer">
                  <div
                    className="relative aspect-video overflow-hidden"
                    onClick={() => setSelectedItem(item)}
                  >
                    <Image
                      src={item.afterImage}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <Maximize2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted mb-2">{item.description}</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {item.area && (
                        <span className="px-2 py-1 rounded-full bg-muted-light text-muted">
                          {item.area} м²
                        </span>
                      )}
                      {item.cleaningType && (
                        <span className="px-2 py-1 rounded-full bg-primary/10 text-primary">
                          {item.cleaningType}
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted text-lg">Работ в этой категории пока нет</p>
          </div>
        )}

        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
              onClick={() => setSelectedItem(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative aspect-video">
                <span className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded z-10">До</span>
                <Image
                  src={selectedItem.beforeImage}
                  alt="До уборки"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
              <div className="relative aspect-video">
                <span className="absolute top-2 left-2 bg-primary/70 text-white text-xs px-2 py-1 rounded z-10">После</span>
                <Image
                  src={selectedItem.afterImage}
                  alt="После уборки"
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            </div>
            <div className="absolute bottom-8 left-0 right-0 text-center text-white">
              <h3 className="text-xl font-semibold">{selectedItem.title}</h3>
              <p className="text-slate-300 mt-2">{selectedItem.description}</p>
            </div>
          </div>
        )}
      </div>
    </Section>
  )
}
