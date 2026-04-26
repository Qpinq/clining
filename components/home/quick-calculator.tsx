'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calculator } from 'lucide-react'
import { PROPERTY_TYPES, CLEANING_TYPES, calculatePrice } from '@/lib/constants'
import { formatPrice } from '@/lib/utils'
import { Input, Label, Select } from '@/components/ui/form'

export function QuickCalculatorSection() {
  const [propertyType, setPropertyType] = useState('apartment-1')
  const [area, setArea] = useState(50)
  const [cleaningType, setCleaningType] = useState('standard')

  const price = calculatePrice(propertyType, area, cleaningType, [], 'once')

  return (
    <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-2 text-white mb-4">Быстрый расчёт стоимости</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Узнайте примерную стоимость уборки за 3 простых шага
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-dark rounded-3xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <Label className="text-slate-300">Тип объекта</Label>
                <Select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="bg-slate-800/50 border-slate-700 text-white"
                >
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </Select>
              </div>

              <div>
                <Label className="text-slate-300">Площадь (м²)</Label>
                <Input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(Math.max(10, Math.min(1000, Number(e.target.value))))}
                  className="bg-slate-800/50 border-slate-700 text-white"
                  min={10}
                  max={1000}
                />
              </div>

              <div>
                <Label className="text-slate-300">Тип уборки</Label>
                <Select
                  value={cleaningType}
                  onChange={(e) => setCleaningType(e.target.value)}
                  className="bg-slate-800/50 border-slate-700 text-white"
                >
                  {CLEANING_TYPES.map((type) => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Примерная стоимость</p>
                  <p className="text-4xl font-bold gradient-text">{formatPrice(price)}</p>
                </div>
                <Calculator className="w-12 h-12 text-primary/50" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/calculator" className="btn-primary flex-1 justify-center">
                Точный расчёт
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contacts" className="btn-outline flex-1 justify-center border-slate-600 text-slate-300 hover:border-primary hover:text-primary">
                Оставить заявку
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
