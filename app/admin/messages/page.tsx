'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Eye, Trash2, Search, Filter, LoaderCircle, XCircle, Clock } from 'lucide-react'

interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/contacts')
      .then((res) => res.json())
      .then((data) => setMessages(data.messages || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = messages.filter((msg) => {
    const q = search.toLowerCase()
    return (
      msg.name.toLowerCase().includes(q) ||
      msg.email.toLowerCase().includes(q) ||
      msg.message.toLowerCase().includes(q)
    )
  })

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить это сообщение?')) return
    setDeleting(id)
    try {
      const res = await fetch(`/api/contacts?id=${id}`, { method: 'DELETE' })
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id))
        if (selectedMessage?.id === id) setSelectedMessage(null)
      }
    } catch {
      alert('Ошибка при удалении')
    } finally {
      setDeleting(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <LoaderCircle className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted">Загрузка сообщений...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Сообщения</h1>
        <p className="text-muted">Входящие сообщения из формы обратной связи</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl border border-border p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Поиск по имени, email или сообщению..."
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Messages List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-16 text-center">
          <Mail className="w-12 h-12 text-muted/30 mx-auto mb-4" />
          <p className="text-muted text-lg">
            {search ? 'Сообщения не найдены' : 'Сообщений пока нет'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl border border-border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground truncate">{msg.name}</h3>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(msg.createdAt).toLocaleString('ru-RU', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-primary mb-2">{msg.email}</p>
                  <p className="text-sm text-muted line-clamp-2">{msg.message}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setSelectedMessage(msg)}
                    className="p-2 rounded-lg text-muted hover:text-primary hover:bg-primary/5 transition-colors"
                    title="Просмотр"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    disabled={deleting === msg.id}
                    className="p-2 rounded-lg text-muted hover:text-error hover:bg-error/5 transition-colors disabled:opacity-50"
                    title="Удалить"
                  >
                    {deleting === msg.id ? (
                      <LoaderCircle className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelectedMessage(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Сообщение</h2>
              <button
                onClick={() => setSelectedMessage(null)}
                className="text-muted hover:text-foreground"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted mb-1">Имя</p>
                  <p className="font-medium">{selectedMessage.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Email</p>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {selectedMessage.email}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted mb-1">Дата</p>
                <p className="text-sm">
                  {new Date(selectedMessage.createdAt).toLocaleString('ru-RU')}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-sm text-muted mb-2">Сообщение</p>
                <p className="text-sm whitespace-pre-wrap bg-muted-light rounded-xl p-4">
                  {selectedMessage.message}
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: Ваше сообщение на CleanPro`}
                  className="btn-primary flex-1 text-center text-sm"
                >
                  Ответить
                </a>
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  disabled={deleting === selectedMessage.id}
                  className="btn-secondary text-sm flex items-center gap-2 disabled:opacity-50"
                >
                  {deleting === selectedMessage.id ? (
                    <LoaderCircle className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  Удалить
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
