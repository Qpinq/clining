'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Star, Hammer, Droplets, Building, Home, UtensilsCrossed, Sofa } from 'lucide-react'

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  star: Star,
  hammer: Hammer,
  droplets: Droplets,
  building: Building,
  home: Home,
  'utensils-crossed': UtensilsCrossed,
  sofa: Sofa,
}

const popularServices = [
  {
    id: 'regular',
    name: 'Поддерживающая уборка',
    description: 'Регулярная уборка квартиры или офиса',
    priceFrom: 120,
    priceUnit: 'за м²',
    icon: 'sparkles',
  },
  {
    id: 'general',
    name: 'Генеральная уборка',
    description: 'Глубокая уборка всех помещений',
    priceFrom: 180,
    priceUnit: 'за м²',
    icon: 'star',
  },
  {
    id: 'after-repair',
    name: 'Уборка после ремонта',
    description: 'Удаление строительной пыли и мусора',
    priceFrom: 240,
    priceUnit: 'за м²',
    icon: 'hammer',
  },
  {
    id: 'windows',
    name: 'Мытьё окон',
    description: 'Окна, рамы, подоконники, сетки',
    priceFrom: 500,
    priceUnit: 'фикс',
    icon: 'droplets',
  },
]

export function PopularServicesSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 mb-4">Популярные услуги</h2>
          <p className="text-body max-w-2xl mx-auto">
            Выберите подходящий тип уборки или рассчитайте точную стоимость в калькуляторе
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-border p-6 card-hover group"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                <p className="text-muted text-sm mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold gradient-text">от {service.priceFrom} ₽</span>
                    <span className="text-xs text-muted ml-1">{service.priceUnit}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-secondary inline-flex gap-2">
            Все услуги
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
