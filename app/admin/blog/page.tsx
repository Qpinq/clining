'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, X, Eye, EyeOff, Calendar, FileText } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  coverImage: string | null
  category: string
  author: string | null
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<BlogPost>>({})
  const [showCreate, setShowCreate] = useState(false)
  const [createForm, setCreateForm] = useState({
    title: '', slug: '', excerpt: '', content: '', coverImage: '',
    category: '', author: '', isPublished: false,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/blog')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.posts || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (createForm.title && !createForm.slug) {
      setCreateForm((prev) => ({
        ...prev,
        slug: prev.title
          .toLowerCase()
          .replace(/[^a-zа-яё0-9\s-]/gi, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .slice(0, 60),
      }))
    }
  }, [createForm.title, createForm.slug])

  const handleDelete = async (slug: string) => {
    if (!confirm('Удалить эту статью?')) return
    try {
      const res = await fetch(`/api/blog/${slug}`, { method: 'DELETE' })
      if (res.ok) setPosts((prev) => prev.filter((p) => p.slug !== slug))
    } catch {
      alert('Ошибка при удалении')
    }
  }

  const handleTogglePublish = async (post: BlogPost) => {
    try {
      const res = await fetch(`/api/blog/${post.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !post.isPublished }),
      })
      if (res.ok) {
        const data = await res.json()
        setPosts((prev) => prev.map((p) => (p.slug === post.slug ? data.post : p)))
      }
    } catch {
      alert('Ошибка при обновлении')
    }
  }

  const handleEdit = (post: BlogPost) => {
    setEditingId(post.id)
    setEditForm(post)
  }

  const handleSave = async () => {
    if (!editingId) return
    const post = posts.find((p) => p.id === editingId)
    if (!post) return
    try {
      const res = await fetch(`/api/blog/${post.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      if (res.ok) {
        const data = await res.json()
        setPosts((prev) => prev.map((p) => (p.id === editingId ? data.post : p)))
        setEditingId(null)
      }
    } catch {
      alert('Ошибка при сохранении')
    }
  }

  const handleCreate = async () => {
    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(createForm),
      })
      if (res.ok) {
        const data = await res.json()
        setPosts((prev) => [data.post, ...prev])
        setShowCreate(false)
        setCreateForm({ title: '', slug: '', excerpt: '', content: '', coverImage: '', category: '', author: '', isPublished: false })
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
          <h1 className="text-2xl font-bold mb-1">Блог</h1>
          <p className="text-muted">Управление статьями блога</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary inline-flex gap-2">
          <Plus className="w-4 h-4" />
          Добавить статью
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-16 text-center">
          <FileText className="w-12 h-12 mx-auto text-muted mb-4" />
          <p className="text-muted">Статей пока нет</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted-light/50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Название</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Категория</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Автор</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Дата</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-muted-light/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium">{post.title}</div>
                    <div className="text-xs text-muted">/{post.slug}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted">{post.category}</td>
                  <td className="px-6 py-4 text-sm text-muted">{post.author || '—'}</td>
                  <td className="px-6 py-4 text-sm text-muted">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(post.createdAt).toLocaleDateString('ru-RU')}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleTogglePublish(post)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        post.isPublished ? 'bg-success/10 text-success' : 'bg-muted text-muted'
                      }`}
                    >
                      {post.isPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {post.isPublished ? 'Опубликована' : 'Черновик'}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(post)} className="p-2 rounded-lg hover:bg-muted-light transition-colors">
                        <Edit className="w-4 h-4 text-muted" />
                      </button>
                      <button onClick={() => handleDelete(post.slug)} className="p-2 rounded-lg hover:bg-error/10 transition-colors">
                        <Trash2 className="w-4 h-4 text-error" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Добавить статью</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Заголовок</label>
                <input className="input-field" value={createForm.title} onChange={(e) => setCreateForm({ ...createForm, title: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Slug URL</label>
                <input className="input-field font-mono text-sm" value={createForm.slug} onChange={(e) => setCreateForm({ ...createForm, slug: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Краткое описание</label>
                <textarea className="input-field min-h-[60px]" value={createForm.excerpt} onChange={(e) => setCreateForm({ ...createForm, excerpt: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Содержание (Markdown)</label>
                <textarea className="input-field min-h-[200px] font-mono text-sm" value={createForm.content} onChange={(e) => setCreateForm({ ...createForm, content: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">Категория</label>
                  <input className="input-field" value={createForm.category} onChange={(e) => setCreateForm({ ...createForm, category: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">Автор</label>
                  <input className="input-field" value={createForm.author} onChange={(e) => setCreateForm({ ...createForm, author: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="input-label">URL обложки</label>
                <input className="input-field" value={createForm.coverImage} onChange={(e) => setCreateForm({ ...createForm, coverImage: e.target.value })} />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="create-published"
                  checked={createForm.isPublished}
                  onChange={(e) => setCreateForm({ ...createForm, isPublished: e.target.checked })}
                  className="rounded border-border"
                />
                <label htmlFor="create-published" className="text-sm">Сразу опубликовать</label>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleCreate} className="btn-primary flex-1">Создать</button>
                <button onClick={() => setShowCreate(false)} className="btn-outline flex-1">Отмена</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {editingId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setEditingId(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Редактировать статью</h2>
              <button onClick={() => setEditingId(null)} className="p-2 rounded-lg hover:bg-muted-light"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="input-label">Заголовок</label>
                <input className="input-field" value={editForm.title || ''} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Краткое описание</label>
                <textarea className="input-field min-h-[60px]" value={editForm.excerpt || ''} onChange={(e) => setEditForm({ ...editForm, excerpt: e.target.value })} />
              </div>
              <div>
                <label className="input-label">Содержание (Markdown)</label>
                <textarea className="input-field min-h-[200px] font-mono text-sm" value={editForm.content || ''} onChange={(e) => setEditForm({ ...editForm, content: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">Категория</label>
                  <input className="input-field" value={editForm.category || ''} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })} />
                </div>
                <div>
                  <label className="input-label">Автор</label>
                  <input className="input-field" value={editForm.author || ''} onChange={(e) => setEditForm({ ...editForm, author: e.target.value })} />
              </div>
              </div>
              <div>
                <label className="input-label">URL обложки</label>
                <input className="input-field" value={editForm.coverImage || ''} onChange={(e) => setEditForm({ ...editForm, coverImage: e.target.value })} />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="edit-published"
                  checked={editForm.isPublished || false}
                  onChange={(e) => setEditForm({ ...editForm, isPublished: e.target.checked })}
                  className="rounded border-border"
                />
                <label htmlFor="edit-published" className="text-sm">Опубликована</label>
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
