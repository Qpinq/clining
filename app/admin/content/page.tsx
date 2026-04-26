'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Save, CheckCircle, LoaderCircle, Plus, Trash2, Edit2 } from 'lucide-react'

interface PageContent {
  id: string
  page: string
  section: string
  key: string
  value: string
  type: string
}

const PAGES = [
  { id: 'home', label: 'Главная' },
  { id: 'about', label: 'О компании' },
  { id: 'contacts', label: 'Контакты' },
]

const DEFAULT_CONTENT: PageContent[] = [
  // Главная — Hero
  { id: 'hero-badge', page: 'home', section: 'hero', key: 'badge', value: 'Профессиональный клининг в Москве', type: 'text' },
  { id: 'hero-title-1', page: 'home', section: 'hero', key: 'title_1', value: 'Чистота без хлопот —', type: 'text' },
  { id: 'hero-title-2', page: 'home', section: 'hero', key: 'title_2', value: 'рассчитайте стоимость за 30 секунд', type: 'text' },
  { id: 'hero-description', page: 'home', section: 'hero', key: 'description', value: 'Калькулятор стоимости, онлайн-заявка, выезд в день обращения. Работаем с квартирами, домами и коммерческими помещениями.', type: 'text' },
  { id: 'hero-cta-primary', page: 'home', section: 'hero', key: 'cta_primary', value: 'Рассчитать стоимость', type: 'text' },
  { id: 'hero-cta-secondary', page: 'home', section: 'hero', key: 'cta_secondary', value: 'Наши услуги', type: 'text' },
  { id: 'hero-stat-1-value', page: 'home', section: 'hero', key: 'stat_1_value', value: '5000+', type: 'text' },
  { id: 'hero-stat-1-label', page: 'home', section: 'hero', key: 'stat_1_label', value: 'Убрано объектов', type: 'text' },
  { id: 'hero-stat-2-value', page: 'home', section: 'hero', key: 'stat_2_value', value: '98%', type: 'text' },
  { id: 'hero-stat-2-label', page: 'home', section: 'hero', key: 'stat_2_label', value: 'Довольных клиентов', type: 'text' },
  { id: 'hero-stat-3-value', page: 'home', section: 'hero', key: 'stat_3_value', value: '6 лет', type: 'text' },
  { id: 'hero-stat-3-label', page: 'home', section: 'hero', key: 'stat_3_label', value: 'На рынке', type: 'text' },
  // Главная — Преимущества
  { id: 'advantages-title', page: 'home', section: 'advantages', key: 'title', value: 'Почему выбирают нас', type: 'text' },
  { id: 'advantages-description', page: 'home', section: 'advantages', key: 'description', value: 'CleanPro — это не просто уборка, а комплексный подход к чистоте вашего пространства', type: 'text' },
  // Главная — CTA
  { id: 'cta-title', page: 'home', section: 'cta', key: 'title', value: 'Готовы к идеальной чистоте?', type: 'text' },
  { id: 'cta-description', page: 'home', section: 'cta', key: 'description', value: 'Рассчитайте стоимость уборки за 30 секунд и оставьте заявку прямо сейчас', type: 'text' },
  { id: 'cta-button-text', page: 'home', section: 'cta', key: 'button_text', value: 'Рассчитать стоимость', type: 'text' },
  // О компании
  { id: 'about-title', page: 'about', section: 'hero', key: 'title', value: 'О компании CleanPro', type: 'text' },
  { id: 'about-description', page: 'about', section: 'hero', key: 'description', value: 'Мы делаем ваш дом и офис безупречно чистыми уже более 6 лет', type: 'text' },
  // Контакты
  { id: 'contacts-title', page: 'contacts', section: 'hero', key: 'title', value: 'Свяжитесь с нами', type: 'text' },
  { id: 'contacts-description', page: 'contacts', section: 'hero', key: 'description', value: 'Мы всегда готовы ответить на ваши вопросы и помочь с выбором услуги', type: 'text' },
]

export default function AdminContentPage() {
  const [selectedPage, setSelectedPage] = useState('home')
  const [content, setContent] = useState<PageContent[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({ section: '', key: '', value: '', type: 'text' })

  useEffect(() => {
    fetch(`/api/page-content?page=${selectedPage}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.pageContent && data.pageContent.length > 0) {
          setContent(data.pageContent)
        } else {
          setContent(DEFAULT_CONTENT.filter((c) => c.page === selectedPage))
        }
      })
      .catch(() => {
        setContent(DEFAULT_CONTENT.filter((c) => c.page === selectedPage))
      })
      .finally(() => setLoading(false))
  }, [selectedPage])

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)

    try {
      const promises = content.map((item) =>
        fetch('/api/page-content', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            page: item.page,
            section: item.section,
            key: item.key,
            value: item.value,
            type: item.type,
          }),
        })
      )

      await Promise.all(promises)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch {
      alert('Ошибка при сохранении контента')
    } finally {
      setSaving(false)
    }
  }

  const handleAddItem = async () => {
    if (!newItem.section || !newItem.key) return

    try {
      const res = await fetch('/api/page-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: selectedPage,
          section: newItem.section,
          key: newItem.key,
          value: newItem.value,
          type: newItem.type,
        }),
      })

      if (res.ok) {
        const data = await res.json()
        setContent((prev) => [...prev, data.pageContent])
        setNewItem({ section: '', key: '', value: '', type: 'text' })
        setShowAddForm(false)
      }
    } catch {
      alert('Ошибка при добавлении элемента')
    }
  }

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Удалить этот элемент?')) return

    try {
      const res = await fetch(`/api/page-content/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setContent((prev) => prev.filter((item) => item.id !== id))
      }
    } catch {
      alert('Ошибка при удалении элемента')
    }
  }

  const groupedContent = content.reduce<Record<string, PageContent[]>>((acc, item) => {
    if (!acc[item.section]) acc[item.section] = []
    acc[item.section].push(item)
    return acc
  }, {})

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <LoaderCircle className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted">Загрузка контента...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Редактирование страниц</h1>
          <p className="text-muted">Управление текстовым контентом на страницах сайта</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-secondary inline-flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Добавить блок
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary inline-flex items-center gap-2 text-sm disabled:opacity-50"
          >
            {saving ? (
              <LoaderCircle className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <CheckCircle className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? 'Сохранение...' : saved ? 'Сохранено!' : 'Сохранить'}
          </button>
        </div>
      </div>

      {/* Page Tabs */}
      <div className="flex gap-2 mb-6 border-b border-border">
        {PAGES.map((page) => (
          <button
            key={page.id}
            onClick={() => setSelectedPage(page.id)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              selectedPage === page.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-foreground hover:border-muted'
            }`}
          >
            {page.label}
          </button>
        ))}
      </div>

      {/* Add Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-border p-6 mb-6"
        >
          <h3 className="text-lg font-semibold mb-4">Новый элемент контента</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-muted mb-1 block">Секция</label>
              <input
                type="text"
                value={newItem.section}
                onChange={(e) => setNewItem({ ...newItem, section: e.target.value })}
                placeholder="hero, advantages, cta..."
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted mb-1 block">Ключ</label>
              <input
                type="text"
                value={newItem.key}
                onChange={(e) => setNewItem({ ...newItem, key: e.target.value })}
                placeholder="title, description..."
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted mb-1 block">Тип</label>
              <select
                value={newItem.type}
                onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                className="input-field w-full"
              >
                <option value="text">Текст</option>
                <option value="html">HTML</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-muted mb-1 block">Значение</label>
              <input
                type="text"
                value={newItem.value}
                onChange={(e) => setNewItem({ ...newItem, value: e.target.value })}
                placeholder="Содержимое..."
                className="input-field w-full"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAddItem} className="btn-primary text-sm">
              Добавить
            </button>
            <button onClick={() => setShowAddForm(false)} className="btn-secondary text-sm">
              Отмена
            </button>
          </div>
        </motion.div>
      )}

      {/* Content Sections */}
      {Object.keys(groupedContent).length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-12 text-center">
          <FileText className="w-12 h-12 text-muted/30 mx-auto mb-4" />
          <p className="text-muted">Нет контента для этой страницы</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary mt-4 inline-flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Добавить первый блок
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedContent).map(([section, items], sectionIndex) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-white rounded-2xl border border-border overflow-hidden"
            >
              <div className="bg-muted-light/50 px-6 py-4 border-b border-border">
                <h3 className="text-lg font-semibold capitalize">{section}</h3>
              </div>
              <div className="divide-y divide-border">
                {items.map((item) => (
                  <div key={item.id} className="px-6 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-mono text-muted">{item.key}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingId(item.id)
                            setEditValue(item.value)
                          }}
                          className="text-muted hover:text-primary transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-muted hover:text-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {editingId === item.id ? (
                      <div className="flex gap-2">
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="input-field flex-1 min-h-[80px] text-sm"
                          rows={3}
                        />
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => {
                              setContent((prev) =>
                                prev.map((i) => (i.id === item.id ? { ...i, value: editValue } : i))
                              )
                              setEditingId(null)
                            }}
                            className="btn-primary text-xs px-3 py-2"
                          >
                            <CheckCircle className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="btn-secondary text-xs px-3 py-2"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-foreground/80 whitespace-pre-wrap">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
