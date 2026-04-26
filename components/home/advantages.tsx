'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, Shield, Droplets, Leaf, Award, Users } from 'lucide-react'

interface ContentMap {
  [key: string]: string
}

const DEFAULT_CONTENT: ContentMap = {
  title: 'Почему более 5 000 клиентов выбирают нас',
  description: 'CleanPro — это не просто уборка, а комплексный подход к чистоте вашего пространства. Мы гарантируем результат или вернём деньги.',
}

const advantages = [
  {
    icon: Clock,
    title: 'Работаем без выходных',
    description: 'Принимаем заявки 7 дней в неделю с 8:00 до 22:00',
  },
  {
    icon: Shield,
    title: 'Страховка имущества',
    description: 'Все наши работы застрахованы на случай повреждений',
  },
  {
    icon: Droplets,
    title: 'Свои средства',
    description: 'Используем профессиональную гипоаллергенную химию',
  },
  {
    icon: Leaf,
    title: 'Экологичность',
    description: 'Безопасные средства для детей и домашних животных',
  },
  {
    icon: Award,
    title: 'Гарантия качества',
    description: 'Бесплатная доделка, если что-то не устроит',
  },
  {
    icon: Users,
    title: 'Опытная команда',
    description: 'Средний стаж наших сотрудников — 4 года',
  },
]

export function AdvantagesSection() {
  const [content, setContent] = useState<ContentMap>(DEFAULT_CONTENT)

  useEffect(() => {
    fetch('/api/page-content?page=home')
      .then((res) => res.json())
      .then((data) => {
        if (data.pageContent && data.pageContent.length > 0) {
          const advItems = data.pageContent.filter((item: any) => item.section === 'advantages')
          const map: ContentMap = { ...DEFAULT_CONTENT }
          advItems.forEach((item: any) => {
            map[item.key] = item.value
          })
          setContent(map)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <section className="section-padding bg-muted-light/50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">{content.title}</h2>
          <p className="text-body max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-border card-hover"
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
