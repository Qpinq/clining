'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Sparkles, Star, Hammer, Droplets, Building, Home, UtensilsCrossed, Sofa, X } from 'lucide-react'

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

const iconOptions = Object.keys(iconMap)

interface Service {
  id: string
  name: string
  description: string | null
  priceFrom: number | null
  priceTo: number | null
  pricePerM2: number | null
  icon: string | null
  category: string
  isActive: boolean
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Service>>({})
  const [showCreate, setShowCreate] = useState(false)
  const [createForm, setCreateForm] = useState({
    name: '', description: '', priceFrom: '', priceTo: '', pricePerM2: '',
    icon: 'sparkles', category: 'apartment', isActive: true,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        setServices(data.services || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить эту услугу?')) return
    try {
      const res = await fetch(`/api/services?id=${id}`, { method: 'DELETE' })
      if (res.ok) setServices((prev) => prev.filter((s) => s.id !== id))
    } catch {
      alert('Ошибка при удалении')
    }
  }

  const handleEdit = (service: Service) => {
    setEditingId(service.id)
    setEditForm(service)
  }

  const handleSave = async () => {
    if (!editingId) return
    try {
      const res = await fetch('/api/services', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      if (res.ok) {
        const data = await res.json()
        setServices((prev) => prev.map((s) => (s.id === editingId ? data.service : s)))
        setEditingId(null)
      }
    } catch {
      alert('Ошибка при сохранении')
    }
  }

  const handleCreate = async () => {
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: createForm.name,
          description: createForm.description,
          priceFrom: createForm.priceFrom ? Number(createForm.priceFrom) : null,
          priceTo: createForm.priceTo ? Number(createForm.priceTo) : null,
          pricePerM2: createForm.pricePerM2 ? Number(createForm.pricePerM2) : null,
          icon: createForm.icon,
          category: createForm.category,
          isActive: createForm.isActive,
        }),
      })
      if (res.ok) {
        const data = await res.json()
        setServices((prev) => [data.service, ...prev])
        setShowCreate(false)
        setCreateForm({ name: '', description: '', priceFrom: '', priceTo: '', pricePerM2: '', icon: 'sparkles', category: 'apartment', isActive: true })
      }
    } catch {
      alert('Ошибка при создании')
    }
  }

  if (loading) return <div className="p-8 text-center text-muted">Загрузка...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Услуги</h1>
          <p className="text-muted">Управление списком услуг и ценами</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary inline-flex gap-2">
          <Plus className="w-4 h-4" />
          Добавить услугу
        </button>
      </div>

      {services.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-16 text-center">
          <p className="text-muted">Услуг пока нет</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted-light/50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Иконка</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Название</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Категория</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Цена от</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Цена до</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">₽/м²</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {services.map((service) => {
                const Icon = iconMap[service.icon || ''] || Sparkles
                return (
                  <tr key={service.id} className="hover:bg-muted-light/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">{service.name}</td>
                    <td className="px-6 py-4 text-sm text-muted">{service.category}</td>
                    <td className="px-6 py-4 text-sm">{service.priceFrom ? `${service.priceFrom} ₽` : '—'}</td>
                    <td className="px-6 py-4 text-sm">{service.priceTo ? `${service.priceTo} ₽` : '—'}</td>
                    <td className="px-6 py-4 text-sm">{service.pricePerM2 ? `${service.pricePerM2} ₽` : '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${service.isActive ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                        {service.isActive ? 'Активна' : 'Неактивна'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(service)} className="p-2 rounded-lg hover:bg-muted-light transition-colors">
                          <Edit className="w-4 h-4 text-muted" />
                        </button>
                        <button onClick={() => handleDelete(service.id)} className="p-2 rounded-lg hover:bg-error/10 transition-colors">
                          <Trash2 className="w-4 h-4 text-error" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Добавить услугу</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Название</label>
                <input className="input-field" value={createForm.name} onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Описание</label>
                <textarea className="input-field min-h-[80px]" value={createForm.description} onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="input-label">Цена от (₽)</label>
                  <input type="number" className="input-field" value={createForm.priceFrom} onChange={(e) => setCreateForm({ ...createForm, priceFrom: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">Цена до (₽)</label>
                  <input type="number" className="input-field" value={createForm.priceTo} onChange={(e) => setCreateForm({ ...createForm, priceTo: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">₽/м²</label>
                  <input type="number" className="input-field" value={createForm.pricePerM2} onChange={(e) => setCreateForm({ ...createForm, pricePerM2: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">Иконка</label>
                  <select className="input-field" value={createForm.icon} onChange={(e) => setCreateForm({ ...createForm, icon: e.target.value })}>
                    {iconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
                <div>
                  <label className="input-label">Категория</label>
                  <input className="input-field" value={createForm.category} onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleCreate} className="btn-primary flex-1">Создать</button>
                <button onClick={() => setShowCreate(false)} className="btn-outline flex-1">Отмена</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Edit Modal */}
      {editingId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setEditingId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Редактировать услугу</h2>
              <button onClick={() => setEditingId(null)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Название</label>
                <input className="input-field" value={editForm.name || ''} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Описание</label>
                <textarea className="input-field min-h-[80px]" value={editForm.description || ''} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="input-label">Цена от (₽)</label>
                  <input type="number" className="input-field" value={editForm.priceFrom || ''} onChange={(e) => setEditForm({ ...editForm, priceFrom: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="input-label">Цена до (₽)</label>
                  <input type="number" className="input-field" value={editForm.priceTo || ''} onChange={(e) => setEditForm({ ...editForm, priceTo: Number(e.target.value) })} />
                </div>
                <div>
                  <label className="input-label">₽/м²</label>
                  <input type="number" className="input-field" value={editForm.pricePerM2 || ''} onChange={(e) => setEditForm({ ...editForm, pricePerM2: Number(e.target.value) })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">Иконка</label>
                  <select className="input-field" value={editForm.icon || ''} onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })}>
                    {iconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
                <div>
                  <label className="input-label">Категория</label>
                  <input className="input-field" value={editForm.category || ''} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} className="btn-primary flex-1">Сохранить</button>
                <button onClick={() => setEditingId(null)} className="btn-outline flex-1">Отмена</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
