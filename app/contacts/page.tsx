'use client'

import { useState, useEffect, useRef } from 'react'
import { Section, SectionTitle, SectionSubtitle } from '@/components/ui/section'
import { Card } from '@/components/ui/card'
import { Input, Label, Textarea } from '@/components/ui/form'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, LoaderCircle } from 'lucide-react'

interface ContentMap {
  [key: string]: string
}

function MapFrame() {
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    
    if (containerRef.current && !containerRef.current.querySelector('script')) {
      const script = document.createElement('script')
      script.type = 'text/javascript'
      script.charset = 'utf-8'
      script.async = true
      script.src = 'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3Af4e9c30eda0ee0d004c917f2cae2da7da46b40f9b680e1872b73a51a3cbc80b4&amp;width=100%25&amp;height=716&amp;lang=ru_RU&amp;scroll=true'
      containerRef.current.appendChild(script)
    }
  }, [])

  if (!mounted) {
    return <div className="w-full h-full min-h-[400px] bg-muted-light rounded-2xl animate-pulse" />
  }

  return (
    <div ref={containerRef} className="w-full" style={{ minHeight: '716px' }} />
  )
}

const DEFAULT_CONTENT: ContentMap = {
  title: 'Свяжитесь с нами',
  subtitle: 'Мы всегда готовы ответить на ваши вопросы и помочь с выбором услуги',
  phone_label: 'Телефон',
  phone_value: '+7 (800) 123-45-67',
  phone_note: 'Бесплатно по России',
  email_label: 'Email',
  email_value: 'info@cleanpro.ru',
  email_note: 'Ответим в течение часа',
  address_label: 'Адрес',
  address_value: 'г. Москва, ул. Примерная, д. 1',
  address_note: 'м. Чистые пруды, 5 мин пешком',
  schedule_label: 'График работы',
  schedule_value: 'Пн-Вс: 8:00 - 22:00',
  schedule_note: 'Без выходных и праздников',
  form_title: 'Напишите нам',
  form_name_placeholder: 'Ваше имя',
  form_email_placeholder: 'email@example.com',
  form_message_placeholder: 'Ваш вопрос или пожелание...',
  form_submit: 'Отправить сообщение',
  form_sending: 'Отправка...',
  form_success_title: 'Сообщение отправлено!',
  form_success_text: 'Мы свяжемся с вами в ближайшее время',
}

export default function ContactsPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [content, setContent] = useState<ContentMap>(DEFAULT_CONTENT)

  useEffect(() => {
    fetch('/api/page-content?page=contacts')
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
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs: { name?: string; email?: string; message?: string } = {}
    if (!formData.name.trim()) errs.name = 'Введите имя'
    if (!formData.email.trim()) errs.email = 'Введите email'
    if (!formData.message.trim()) errs.message = 'Введите сообщение'
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setIsSending(true)
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        const data = await res.json()
        alert(data.error || 'Ошибка при отправке')
      }
    } catch {
      alert('Ошибка при отправке. Попробуйте позже.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <Section>
      <div className="container-custom">
        <SectionTitle>{content.title}</SectionTitle>
        <SectionSubtitle>{content.subtitle}</SectionSubtitle>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{content.phone_label}</h3>
                  <a href="tel:+78001234567" className="text-primary hover:underline">
                    {content.phone_value}
                  </a>
                  <p className="text-sm text-muted mt-1">{content.phone_note}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{content.email_label}</h3>
                  <a href="mailto:info@cleanpro.ru" className="text-primary hover:underline">
                    {content.email_value}
                  </a>
                  <p className="text-sm text-muted mt-1">{content.email_note}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{content.address_label}</h3>
                  <p className="text-foreground">{content.address_value}</p>
                  <p className="text-sm text-muted mt-1">{content.address_note}</p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{content.schedule_label}</h3>
                  <p className="text-foreground">{content.schedule_value}</p>
                  <p className="text-sm text-muted mt-1">{content.schedule_note}</p>
                </div>
              </div>
            </Card>

            <div className="flex gap-3">
              <a
                href="https://wa.me/78001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="https://t.me/cleanpro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition-colors"
              >
                <Send className="w-5 h-5" />
                Telegram
              </a>
            </div>
          </div>

          <Card className="p-8">
            <h3 className="text-xl font-semibold mb-6">{content.form_title}</h3>
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-success" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{content.form_success_title}</h4>
                <p className="text-muted">{content.form_success_text}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label>Имя *</Label>
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value })
                      if (errors.name) setErrors({ ...errors, name: undefined })
                    }}
                    placeholder={content.form_name_placeholder}
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && <p className="text-sm text-red-500 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label>Email *</Label>
                  <Input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value })
                      if (errors.email) setErrors({ ...errors, email: undefined })
                    }}
                    placeholder={content.form_email_placeholder}
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <Label>Сообщение *</Label>
                  <Textarea
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value })
                      if (errors.message) setErrors({ ...errors, message: undefined })
                    }}
                    placeholder={content.form_message_placeholder}
                    className={errors.message ? 'border-red-500' : ''}
                  />
                  {errors.message && <p className="text-sm text-red-500 mt-1">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-primary w-full" disabled={isSending}>
                  {isSending ? (
                    <>
                      <LoaderCircle className="w-4 h-4 animate-spin" />
                      {content.form_sending}
                    </>
                  ) : (
                    <>
                      {content.form_submit}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Card>
        </div>

        <div className="mt-16 rounded-2xl overflow-hidden border border-border">
          <MapFrame />
        </div>
      </div>
    </Section>
  )
}
