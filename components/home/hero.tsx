'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

interface ContentMap {
  [key: string]: string
}

const DEFAULT_CONTENT: ContentMap = {
  badge: '✨ Профессиональный клининг в Москве и Московской области',
  title_1: 'Чистота без хлопот —',
  title_2: 'рассчитайте стоимость уборки за 30 секунд онлайн',
  description: 'Профессиональная уборка квартир, домов, офисов и коммерческих помещений. Калькулятор стоимости, онлайн-заявка, выезд бригады в день обращения. Используем экологичные средства и профессиональное оборудование Karcher.',
  cta_primary: 'Рассчитать стоимость уборки',
  cta_secondary: 'Посмотреть все услуги',
  stat_1_value: '5 000+',
  stat_1_label: 'Убранных объектов',
  stat_2_value: '98%',
  stat_2_label: 'Клиентов рекомендуют нас',
  stat_3_value: '6+ лет',
  stat_3_label: 'Опыта на рынке Москвы',
}

export function HeroSection() {
  const [content, setContent] = useState<ContentMap>(DEFAULT_CONTENT)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    fetch('/api/page-content?page=home')
      .then((res) => res.json())
      .then((data) => {
        if (data.pageContent && data.pageContent.length > 0) {
          const heroItems = data.pageContent.filter((item: any) => item.section === 'hero')
          const map: ContentMap = { ...DEFAULT_CONTENT }
          heroItems.forEach((item: any) => {
            map[item.key] = item.value
          })
          setContent(map)
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true))
  }, [])

  if (!loaded) {
    return (
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-primary/5 to-secondary/5" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="animate-pulse space-y-6">
                <div className="h-8 w-64 bg-muted-light rounded-full" />
                <div className="h-14 w-full bg-muted-light rounded" />
                <div className="h-14 w-3/4 bg-muted-light rounded" />
                <div className="h-6 w-full bg-muted-light rounded" />
                <div className="h-6 w-3/4 bg-muted-light rounded" />
                <div className="flex gap-4">
                  <div className="h-12 w-48 bg-muted-light rounded-xl" />
                  <div className="h-12 w-40 bg-muted-light rounded-xl" />
                </div>
                <div className="grid grid-cols-3 gap-6 mt-12">
                  {[1, 2, 3].map(i => (
                    <div key={i}>
                      <div className="h-8 w-16 bg-muted-light rounded" />
                      <div className="h-4 w-24 bg-muted-light rounded mt-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="animate-pulse h-[500px] w-full bg-muted-light rounded-3xl" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-primary/5 to-secondary/5" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                {content.badge}
              </div>

              <h1 className="heading-1 mb-6">
                {content.title_1}{' '}
                <span className="gradient-text">{content.title_2}</span>
              </h1>

              <p className="text-body mb-8 max-w-xl">
                {content.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/calculator" className="btn-primary text-lg">
                  {content.cta_primary}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/services" className="btn-secondary text-lg">
                  {content.cta_secondary}
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12 grid grid-cols-3 gap-6"
            >
              {[
                { value: content.stat_1_value, label: content.stat_1_label },
                { value: content.stat_2_value, label: content.stat_2_label },
                { value: content.stat_3_value, label: content.stat_3_label },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              {/* Main visual - gradient card */}
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border-4 border-white bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/5 p-8 h-[500px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                    <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Идеальная чистота</h3>
                  <p className="text-muted max-w-xs mx-auto">Профессиональный подход к каждому квадратному метру вашего пространства</p>
                  
                  {/* Decorative dots */}
                  <div className="mt-6 flex justify-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="w-2 h-2 rounded-full bg-primary/40"
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Floating card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Гарантия качества</p>
                    <p className="text-xs text-muted">Бесплатная доделка</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Быстрый выезд</p>
                    <p className="text-xs text-muted">В день обращения</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
