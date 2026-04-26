'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface ContentMap {
  [key: string]: string
}

const DEFAULT_CONTENT: ContentMap = {
  title: 'Готовы к идеальной чистоте прямо сейчас?',
  description: 'Рассчитайте точную стоимость уборки за 30 секунд и получите скидку 10% на первый заказ. Оставьте заявку — и мы перезвоним в 5 минут.',
  button_text: 'Рассчитать стоимость со скидкой',
}

export function CTASection() {
  const [content, setContent] = useState<ContentMap>(DEFAULT_CONTENT)

  useEffect(() => {
    fetch('/api/page-content?page=home')
      .then((res) => res.json())
      .then((data) => {
        if (data.pageContent && data.pageContent.length > 0) {
          const ctaItems = data.pageContent.filter((item: any) => item.section === 'cta')
          const map: ContentMap = { ...DEFAULT_CONTENT }
          ctaItems.forEach((item: any) => {
            map[item.key] = item.value
          })
          setContent(map)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-primary p-12 md:p-16 text-center text-white"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <Sparkles className="w-12 h-12 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {content.title}
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              {content.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/calculator" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-white text-primary hover:bg-white/90 transition-colors shadow-lg">
                {content.button_text}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contacts" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold border-2 border-white/30 text-white hover:bg-white/10 transition-colors">
                Связаться с нами
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
