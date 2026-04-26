'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Image as ImageIcon, X } from 'lucide-react'
import Image from 'next/image'

interface PortfolioItem {
  id: string
  title: string
  description: string | null
  beforeImage: string
  afterImage: string
  category: string
  area: number | null
  address: string | null
  cleaningType: string | null
}

const CATEGORIES = ['apartment', 'office', 'house', 'restaurant']

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null)
  const [createForm, setCreateForm] = useState({
    title: '', description: '', beforeImage: '', afterImage: '',
    category: 'apartment', area: '', address: '', cleaningType: '',
  })
  const [editForm, setEditForm] = useState<Partial<PortfolioItem>>({})

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => {
        setItems(data.portfolio || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить эту работу из портфолио?')) return
    try {
      const res = await fetch(`/api/portfolio?id=${id}`, { method: 'DELETE' })
      if (res.ok) setItems((prev) => prev.filter((item) => item.id !== id))
    } catch {
      alert('Ошибка при удалении')
    }
  }

  const handleCreate = async () => {
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...createForm,
          area: createForm.area ? Number(createForm.area) : null,
        }),
      })
      if (res.ok) {
        const data = await res.json()
        setItems((prev) => [data.portfolio, ...prev])
        setShowCreate(false)
        setCreateForm({ title: '', description: '', beforeImage: '', afterImage: '', category: 'apartment', area: '', address: '', cleaningType: '' })
      }
    } catch {
      alert('Ошибка при создании')
    }
  }

  const handleSaveEdit = async () => {
    if (!editingItem) return
    try {
      const res = await fetch('/api/portfolio', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      if (res.ok) {
        const data = await res.json()
        setItems((prev) => prev.map((item) => (item.id === editingItem.id ? data.portfolio : item)))
        setEditingItem(null)
      }
    } catch {
      alert('Ошибка при сохранении')
    }
  }

  if (loading) return <div className="p-8 text-center text-muted">Загрузка...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Портфолио</h1>
          <p className="text-muted">Управление фотографиями работ</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary inline-flex gap-2">
          <Plus className="w-4 h-4" />
          Добавить работу
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-border">
          <ImageIcon className="w-12 h-12 text-muted/30 mx-auto mb-4" />
          <p className="text-muted">Портфолио пусто. Добавьте первую работу.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl border border-border overflow-hidden group"
            >
              <div className="grid grid-cols-2 gap-0">
                <div className="relative aspect-square">
                  <span className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded z-10">До</span>
                  <Image src={item.beforeImage} alt="До" fill className="object-cover" />
                </div>
                <div className="relative aspect-square">
                  <span className="absolute top-2 left-2 bg-primary/70 text-white text-xs px-2 py-1 rounded z-10">После</span>
                  <Image src={item.afterImage} alt="После" fill className="object-cover" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted mb-3 line-clamp-2">{item.description}</p>
                <div className="flex flex-wrap gap-2 text-xs mb-3">
                  {item.area && (
                    <span className="px-2 py-1 rounded-full bg-muted-light text-muted">{item.area} м²</span>
                  )}
                  {item.category && (
                    <span className="px-2 py-1 rounded-full bg-primary/10 text-primary">{item.category}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingItem(item); setEditForm(item) }} className="flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-muted-light text-sm font-medium hover:bg-primary/10 hover:text-primary transition-colors">
                    <Edit className="w-3 h-3" />
                    Редактировать
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg bg-muted-light text-muted hover:bg-error/10 hover:text-error transition-colors">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Добавить работу</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Название</label>
                <input className="input-field" value={createForm.title} onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Описание</label>
                <textarea className="input-field min-h-[80px]" value={createForm.description} onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">URL фото «До»</label>
                  <input className="input-field" value={createForm.beforeImage} onChange={(e) => setCreateForm({ ...createForm, beforeImage: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">URL фото «После»</label>
                  <input className="input-field" value={createForm.afterImage} onChange={(e) => setCreateForm({ ...createForm, afterImage: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">Категория</label>
                <select className="input-field" value={createForm.category} onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })}>
                  {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Площадь (м²)</label>
                  <input type="number" className="input-field" value={createForm.area} onChange={(e) => setCreateForm({ ...createForm, area: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">Тип уборки</label>
                  <input className="input-field" value={createForm.cleaningType} onChange={(e) => setCreateForm({ ...createForm, cleaningType: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">Адрес</label>
                <input className="input-field" value={createForm.address} onChange={(e) => setCreateForm({ ...createForm, address: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={handleCreate} className="btn-primary flex-1">Создать</button>
                <button onClick={() => setShowCreate(false)} className="btn-outline flex-1">Отмена</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setEditingItem(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Редактировать работу</h2>
              <button onClick={() => setEditingItem(null)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Название</label>
                <input className="input-field" value={editForm.title || ''} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Описание</label>
                <textarea className="input-field min-h-[80px]" value={editForm.description || ''} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">URL фото «До»</label>
                  <input className="input-field" value={editForm.beforeImage || ''} onChange={(e) => setEditForm({ ...editForm, beforeImage: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">URL фото «После»</label>
                  <input className="input-field" value={editForm.afterImage || ''} onChange={(e) => setEditForm({ ...editForm, afterImage: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">Категория</label>
                <select className="input-field" value={editForm.category || ''} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>
                  {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label">Площадь (м²)</label>
                  <input type="number" className="input-field" value={editForm.area || ''} onChange={(e) => setEditForm({ ...editForm, area: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="input-label">Тип уборки</label>
                  <input className="input-field" value={editForm.cleaningType || ''} onChange={(e) => setEditForm({ ...editForm, cleaningType: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">Адрес</label>
                <input className="input-field" value={editForm.address || ''} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={handleSaveEdit} className="btn-primary flex-1">Сохранить</button>
                <button onClick={() => setEditingItem(null)} className="btn-outline flex-1">Отмена</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
