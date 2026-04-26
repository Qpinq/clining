'use client'

import { useState, useEffect } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { Users, Award, Target, Heart, LoaderCircle } from 'lucide-react'

interface ContentMap {
  [key: string]: string
}

const DEFAULT_CONTENT: ContentMap = {
  title: 'О компании CleanPro',
  subtitle: 'Мы делаем ваш мир чище с 2018 года',
  description: 'CleanPro — это команда профессионалов, которая специализируется на всех видах клининговых услуг. Мы работаем с частными клиентами, управляющими компаниями, офисами, ресторанами и магазинами. Наша миссия — сделать чистоту доступной и удобной для каждого.',
  stat_1_value: '5000+',
  stat_1_label: 'Убрано объектов',
  stat_2_value: '98%',
  stat_2_label: 'Довольных клиентов',
  stat_3_value: '50+',
  stat_3_label: 'Сотрудников',
  stat_4_value: '6 лет',
  stat_4_label: 'На рынке',
  values_title: 'Наши ценности',
  team_title: 'Наша команда',
}

const team = [
  { name: 'Алексей Иванов', role: 'Генеральный директор', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' },
  { name: 'Мария Петрова', role: 'Руководитель отдела клининга', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
  { name: 'Дмитрий Сидоров', role: 'Менеджер по работе с клиентами', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
  { name: 'Елена Козлова', role: 'Координатор выездных бригад', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face' },
]

const values = [
  { icon: Users, title: 'Команда профессионалов', description: 'Наши сотрудники проходят регулярное обучение и аттестацию' },
  { icon: Award, title: 'Качество на первом месте', description: 'Используем только проверенные средства и оборудование' },
  { icon: Target, title: 'Индивидуальный подход', description: 'Каждый клиент для нас важен, подбираем оптимальное решение' },
  { icon: Heart, title: 'Забота о клиентах', description: 'Гарантия результата и бесплатная доделка при необходимости' },
]

export default function AboutPage() {
  const [content, setContent] = useState<ContentMap>(DEFAULT_CONTENT)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    fetch('/api/page-content?page=about')
      .then((res) => res.json())
      .then((data) => {
        if (data.pageContent && data.pageContent.length > 0) {
          const map: ContentMap = { ...DEFAULT_CONTENT }
          data.pageContent.forEach((item: any) => {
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
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <LoaderCircle className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted">Загрузка...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Section>
        <div className="container-custom">
          <SectionTitle>{content.title}</SectionTitle>
          <SectionSubtitle>{content.subtitle}</SectionSubtitle>

          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-body">{content.description}</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { value: content.stat_1_value, label: content.stat_1_label },
              { value: content.stat_2_value, label: content.stat_2_label },
              { value: content.stat_3_value, label: content.stat_3_label },
              { value: content.stat_4_value, label: content.stat_4_label },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-muted-light/50">
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">{content.values_title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title}>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-muted text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container-custom">
          <h2 className="heading-2 text-center mb-12">{content.team_title}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} hover={false} className="text-center p-6">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
