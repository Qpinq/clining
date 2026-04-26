'use client'

import { useState, useEffect } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { SERVICES_DATA } from '@/lib/constants'
import Link from 'next/link'
import { ArrowRight, Sparkles, Star, Hammer, Droplets, Building, Home, UtensilsCrossed, Sofa, LoaderCircle } from 'lucide-react'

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

interface Service {
  id: string
  name: string
  description: string | null
  priceFrom: number | null
  priceTo: number | null
  icon: string | null
  category: string
  isActive: boolean
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (data.services && data.services.length > 0) {
          setServices(data.services.filter((s: Service) => s.isActive))
        } else {
          setServices(SERVICES_DATA as unknown as Service[])
        }
        setLoading(false)
      })
      .catch(() => {
        setServices(SERVICES_DATA as unknown as Service[])
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="flex items-center justify-center py-20"><LoaderCircle className="w-12 h-12 animate-spin text-primary" /></div>

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>Наши услуги</SectionTitle>
        <SectionSubtitle>
          Полный спектр клининговых услуг для квартир, домов и коммерческих помещений
        </SectionSubtitle>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[(service as any).icon || ''] || Sparkles
            return (
              <Card key={service.id} className="group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-muted text-sm mb-4">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    {service.priceFrom && (
                      <span className="text-2xl font-bold gradient-text">
                        от {service.priceFrom} ₽
                      </span>
                    )}
                    {service.priceTo && (
                      <span className="text-muted text-sm ml-2">
                        — до {service.priceTo} ₽
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted mb-6">
            Не нашли нужную услугу? Рассчитайте точную стоимость в нашем калькуляторе
          </p>
          <Link href="/calculator" className="btn-primary inline-flex gap-2">
            Открыть калькулятор
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </Section>
  )
}
