'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { Input, Label, Select, Textarea } from '@/components/ui/form'
import {
  PROPERTY_TYPES,
  CLEANING_TYPES,
  EXTRA_SERVICES,
  FREQUENCY_OPTIONS,
} from '@/lib/constants'
import { formatPrice } from '@/lib/utils'
import { ChevronRight, ChevronLeft, Check, Home, Ruler, Sparkles, Package, CalendarDays, Send, LoaderCircle } from 'lucide-react'

const steps = [
  { id: 'property', label: 'Тип объекта', icon: Home },
  { id: 'area', label: 'Площадь', icon: Ruler },
  { id: 'cleaning', label: 'Тип уборки', icon: Sparkles },
  { id: 'extras', label: 'Доп. услуги', icon: Package },
  { id: 'frequency', label: 'Периодичность', icon: CalendarDays },
  { id: 'order', label: 'Заявка', icon: Send },
]

export default function CalculatorPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [propertyType, setPropertyType] = useState('apartment-1')
  const [area, setArea] = useState(50)
  const [cleaningType, setCleaningType] = useState('standard')
  const [extraServices, setExtraServices] = useState<string[]>([])
  const [frequency, setFrequency] = useState('once')
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', address: '', date: '', comment: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string }>({})
  const [settings, setSettings] = useState<Record<string, number>>({})
  const [settingsLoading, setSettingsLoading] = useState(true)
  const [addressSuggestions, setAddressSuggestions] = useState<{ display_name: string }[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [addressLoading, setAddressLoading] = useState(false)
  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '')
    if (digits.length === 0) return ''
    let normalized = digits
    if (normalized[0] === '8') normalized = '7' + normalized.slice(1)
    if (normalized[0] !== '7') normalized = '7' + normalized
    const d = normalized.slice(0, 11)
    let formatted = '+7'
    if (d.length > 1) formatted += ` (${d.slice(1, 4)}`
    if (d.length > 4) formatted += `) ${d.slice(4, 7)}`
    if (d.length > 7) formatted += `-${d.slice(7, 9)}`
    if (d.length > 9) formatted += `-${d.slice(9, 11)}`
    return formatted
  }

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhone(value)
    setFormData({ ...formData, phone: formatted })
    if (formErrors.phone) setFormErrors({ ...formErrors, phone: undefined })
  }

  const searchAddress = async (query: string) => {
    if (query.length < 3) {
      setAddressSuggestions([])
      setShowSuggestions(false)
      return
    }
    setAddressLoading(true)
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', Россия')}&limit=5&addressdetails=1&accept-language=ru`)
      if (res.ok) {
        const data = await res.json()
        setAddressSuggestions(data)
        setShowSuggestions(data.length > 0)
      }
    } catch {
      setAddressSuggestions([])
      setShowSuggestions(false)
    }
    setAddressLoading(false)
  }

  const selectAddress = (displayName: string) => {
    setFormData({ ...formData, address: displayName })
    setShowSuggestions(false)
    setAddressSuggestions([])
  }

  const minDate = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16)
  const maxDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16)

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings && Object.keys(data.settings).length > 0) {
          setSettings(data.settings)
        }
      })
      .catch(() => {})
      .finally(() => setSettingsLoading(false))
  }, [])

  const getPricePerM2 = (id: string) => {
    const defaultType = PROPERTY_TYPES.find(t => t.id === id)
    return settings[`price_${id}`] !== undefined ? settings[`price_${id}`] : (defaultType?.pricePerM2 || 120)
  }

  const getCoefficient = (id: string) => {
    const defaultType = CLEANING_TYPES.find(t => t.id === id)
    return settings[`coeff_${id}`] !== undefined ? settings[`coeff_${id}`] : (defaultType?.coefficient || 1.0)
  }

  const getExtraPrice = (id: string) => {
    const defaultService = EXTRA_SERVICES.find(s => s.id === id)
    return settings[`extra_${id}`] !== undefined ? settings[`extra_${id}`] : (defaultService?.price || 0)
  }

  const getFrequencyDiscount = (id: string) => {
    const defaultFreq = FREQUENCY_OPTIONS.find(f => f.id === id)
    return settings[`freq_${id}`] !== undefined ? settings[`freq_${id}`] : (defaultFreq?.discount || 0)
  }

  const totalPrice = (() => {
    const property = PROPERTY_TYPES.find(p => p.id === propertyType)
    const cleaning = CLEANING_TYPES.find(c => c.id === cleaningType)
    const freq = FREQUENCY_OPTIONS.find(f => f.id === frequency)

    if (!property || !cleaning || !freq) return 0

    const pricePerM2 = getPricePerM2(propertyType)
    const coefficient = getCoefficient(cleaningType)
    const basePrice = area * pricePerM2
    const withCleaning = basePrice * coefficient
    const extrasTotal = extraServices.reduce((sum, id) => sum + getExtraPrice(id), 0)
    const subtotal = withCleaning + extrasTotal
    const discount = getFrequencyDiscount(frequency) / 100
    return Math.round(subtotal * (1 - discount))
  })()

  const toggleExtraService = useCallback((id: string) => {
    setExtraServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }, [])

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1))
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 0))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errors: { name?: string; phone?: string } = {}
    if (!formData.name.trim()) errors.name = 'Введите ваше имя'
    if (!formData.phone.trim()) errors.phone = 'Введите номер телефона'
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }
    setFormErrors({})
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          serviceType: 'calculator',
          propertyType,
          area,
          cleaningType,
          extraServices,
          frequency,
          totalPrice,
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        alert(data.error || 'Ошибка при отправке заявки')
        return
      }
      setIsSubmitted(true)
      window.location.href = '/thank-you'
    } catch {
      alert('Ошибка при отправке заявки. Попробуйте позже.')
    }
  }

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>Калькулятор стоимости</SectionTitle>
        <SectionSubtitle>
          {settingsLoading ? 'Загрузка калькулятора...' : 'Рассчитайте точную стоимость уборки за несколько шагов'}
        </SectionSubtitle>

        {settingsLoading ? (
          <div className="flex items-center justify-center py-20">
            <LoaderCircle className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Progress */}
            <div className="flex items-center justify-center mb-8 sm:mb-12 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-visible">
              <div className="flex items-center gap-1 sm:gap-0">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  const isActive = index === currentStep
                  const isCompleted = index < currentStep
                  return (
                    <div key={step.id} className="flex items-center">
                      <button
                        onClick={() => setCurrentStep(index)}
                        className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-primary text-white shadow-lg shadow-primary/25'
                            : isCompleted
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted-light text-muted'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span className="hidden sm:inline">{step.label}</span>
                      </button>
                      {index < steps.length - 1 && (
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted/30 mx-0.5 sm:mx-2 shrink-0" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="max-w-2xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-4 sm:p-6 md:p-8">
                    {/* Step 1: Property Type */}
                    {currentStep === 0 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Выберите тип объекта</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {PROPERTY_TYPES.map((type) => {
                            const price = getPricePerM2(type.id)
                            return (
                              <button
                                key={type.id}
                                onClick={() => setPropertyType(type.id)}
                                className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all ${
                                  propertyType === type.id
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/30'
                                }`}
                              >
                                <div className="font-semibold text-sm sm:text-base">{type.name}</div>
                                <div className="text-xs sm:text-sm text-muted mt-1">от {price} ₽/м²</div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 2: Area */}
                    {currentStep === 1 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Укажите площадь помещения</h3>
                        <div className="mb-4 sm:mb-6">
                          <Label>Площадь (м²)</Label>
                          <Input
                            type="number"
                            value={area}
                            onChange={(e) => setArea(Math.max(10, Math.min(1000, Number(e.target.value))))}
                            min={10}
                            max={1000}
                            className="text-lg"
                          />
                        </div>
                        <div>
                          <Label>Или выберите на слайдере</Label>
                          <input
                            type="range"
                            min={10}
                            max={500}
                            value={area}
                            onChange={(e) => setArea(Number(e.target.value))}
                            className="w-full mt-2 accent-primary"
                          />
                          <div className="flex justify-between text-xs sm:text-sm text-muted mt-1">
                            <span>10 м²</span>
                            <span className="font-semibold text-foreground">{area} м²</span>
                            <span>500 м²</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Cleaning Type */}
                    {currentStep === 2 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Выберите тип уборки</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {CLEANING_TYPES.map((type) => {
                            const coeff = getCoefficient(type.id)
                            return (
                              <button
                                key={type.id}
                                onClick={() => setCleaningType(type.id)}
                                className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all ${
                                  cleaningType === type.id
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/30'
                                }`}
                              >
                                <div className="font-semibold text-sm sm:text-base">{type.name}</div>
                                <div className="text-xs sm:text-sm text-muted mt-1">
                                  ×{coeff} к базовой цене
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 4: Extra Services */}
                    {currentStep === 3 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Дополнительные услуги</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                          {EXTRA_SERVICES.map((service) => {
                            const isSelected = extraServices.includes(service.id)
                            const price = getExtraPrice(service.id)
                            return (
                              <button
                                key={service.id}
                                onClick={() => toggleExtraService(service.id)}
                                className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between gap-2 ${
                                  isSelected
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/30'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="font-medium text-xs sm:text-sm truncate">{service.name}</div>
                                  <div className="text-xs text-muted mt-0.5 sm:mt-1">от {price} ₽</div>
                                </div>
                                {isSelected && (
                                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                                  </div>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 5: Frequency */}
                    {currentStep === 4 && (
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Периодичность уборки</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                          {FREQUENCY_OPTIONS.map((option) => {
                            const discount = getFrequencyDiscount(option.id)
                            return (
                              <button
                                key={option.id}
                                onClick={() => setFrequency(option.id)}
                                className={`p-3 sm:p-4 rounded-xl border-2 text-left transition-all ${
                                  frequency === option.id
                                    ? 'border-primary bg-primary/5'
                                    : 'border-border hover:border-primary/30'
                                }`}
                              >
                                <div className="font-semibold text-sm sm:text-base">{option.name}</div>
                                <div className="text-xs sm:text-sm text-muted mt-1">
                                  {discount > 0 ? `Скидка ${discount}%` : 'Без скидки'}
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 6: Order Form */}
                    {currentStep === 5 && (
                      <form onSubmit={handleSubmit}>
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Оставьте заявку</h3>
                        <div className="space-y-3 sm:space-y-4">
                          <div>
                            <Label>Имя *</Label>
                            <Input
                              required
                              value={formData.name}
                              onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value })
                                if (formErrors.name) setFormErrors({ ...formErrors, name: undefined })
                              }}
                              placeholder="Ваше имя"
                              className={formErrors.name ? 'border-red-500' : ''}
                            />
                            {formErrors.name && (
                              <p className="text-xs sm:text-sm text-red-500 mt-1">{formErrors.name}</p>
                            )}
                          </div>
                          <div>
                            <Label>Телефон *</Label>
                            <Input
                              required
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handlePhoneChange(e.target.value)}
                              placeholder="+7 (___) ___-__-__"
                              className={formErrors.phone ? 'border-red-500' : ''}
                            />
                            {formErrors.phone && (
                              <p className="text-xs sm:text-sm text-red-500 mt-1">{formErrors.phone}</p>
                            )}
                          </div>
                          <div>
                            <Label>Email</Label>
                            <Input
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="email@example.com"
                            />
                          </div>
                          <div className="relative">
                            <Label>Адрес</Label>
                            <div className="relative">
                              <Input
                                value={formData.address}
                                onChange={(e) => {
                                  setFormData({ ...formData, address: e.target.value })
                                  searchAddress(e.target.value)
                                }}
                                onFocus={() => addressSuggestions.length > 0 && setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                placeholder="Начните вводить адрес..."
                                autoComplete="off"
                              />
                              {addressLoading && (
                                <LoaderCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted" />
                              )}
                            </div>
                            {showSuggestions && addressSuggestions.length > 0 && (
                              <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                                {addressSuggestions.map((suggestion, index) => (
                                  <button
                                    key={index}
                                    type="button"
                                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors border-b border-border last:border-b-0 truncate"
                                    onMouseDown={() => selectAddress(suggestion.display_name)}
                                  >
                                    {suggestion.display_name}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                          <div>
                            <Label>Дата и время</Label>
                            <Input
                              type="datetime-local"
                              value={formData.date}
                              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                              min={minDate}
                              max={maxDate}
                            />
                          </div>
                          <div>
                            <Label>Комментарий</Label>
                            <Textarea
                              value={formData.comment}
                              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                              placeholder="Дополнительные пожелания..."
                            />
                          </div>
                        </div>
                      </form>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-border gap-2 sm:gap-4">
                      <button
                        onClick={prevStep}
                        disabled={currentStep === 0}
                        className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm px-3 sm:px-4 py-2 shrink-0"
                      >
                        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Назад</span>
                      </button>

                      <div className="text-center shrink-0">
                        <div className="text-xs sm:text-sm text-muted">Итого:</div>
                        <div className="text-xl sm:text-3xl font-bold gradient-text leading-tight">{formatPrice(totalPrice)}</div>
                      </div>

                      {currentStep < 5 ? (
                        <button onClick={nextStep} className="btn-primary text-xs sm:text-sm px-3 sm:px-4 py-2 shrink-0">
                          <span className="hidden sm:inline">Далее</span>
                          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      ) : (
                        <button onClick={handleSubmit} className="btn-primary text-xs sm:text-sm px-3 sm:px-4 py-2 shrink-0" disabled={isSubmitted}>
                          {isSubmitted ? (
                            <>
                              <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              <span className="hidden sm:inline">Отправлено</span>
                            </>
                          ) : (
                            <>
                              <span className="hidden sm:inline">Отправить</span>
                              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </Section>
  )
}
