'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FileText, Search, Filter, Eye, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react'

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  new: { label: 'Новая', icon: AlertCircle, color: 'text-primary', bg: 'bg-primary/10' },
  processing: { label: 'В обработке', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
  confirmed: { label: 'Подтверждена', icon: CheckCircle, color: 'text-secondary', bg: 'bg-secondary/10' },
  completed: { label: 'Выполнена', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
  cancelled: { label: 'Отменена', icon: XCircle, color: 'text-error', bg: 'bg-error/10' },
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null)

  useEffect(() => {
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []))
  }, [])

  const filteredOrders = orders.filter((order) => {
    const matchesFilter = filter === 'all' || order.status === filter
    const matchesSearch =
      !search ||
      order.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.phone?.includes(search) ||
      order.address?.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const updateStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, status } : o))
        )
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => ({ ...prev, status }))
        }
      }
    } catch {
      alert('Ошибка при обновлении статуса')
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Заявки</h1>
        <p className="text-muted">Управление заявками клиентов</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск по имени, телефону, адресу..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'new', 'processing', 'confirmed', 'completed', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-primary text-white'
                    : 'bg-muted-light text-muted hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {status === 'all' ? 'Все' : statusConfig[status]?.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-muted/30 mx-auto mb-4" />
            <p className="text-muted">Заявок не найдено</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted-light/50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">ID</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Клиент</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Услуга</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Сумма</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Статус</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Дата</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredOrders.map((order) => {
                  const status = statusConfig[order.status] || statusConfig.new
                  const StatusIcon = status.icon
                  return (
                    <tr key={order.id} className="hover:bg-muted-light/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono text-muted">{order.id.slice(0, 8)}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium">{order.name}</div>
                        <div className="text-xs text-muted">{order.phone}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">{order.serviceType || 'Калькулятор'}</td>
                      <td className="px-6 py-4 text-sm font-semibold">{order.totalPrice?.toLocaleString('ru-RU')} ₽</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">{new Date(order.createdAt).toLocaleDateString('ru-RU')}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="text-primary hover:text-primary-dark text-sm font-medium"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setSelectedOrder(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Заявка #{selectedOrder.id.slice(0, 8)}</h2>
              <button onClick={() => setSelectedOrder(null)} className="text-muted hover:text-foreground">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted mb-1">Имя</p>
                  <p className="font-medium">{selectedOrder.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Телефон</p>
                  <p className="font-medium">{selectedOrder.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Email</p>
                  <p className="font-medium">{selectedOrder.email || '—'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted mb-1">Адрес</p>
                  <p className="font-medium">{selectedOrder.address || '—'}</p>
                </div>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-sm text-muted mb-2">Параметры уборки</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p><span className="text-muted">Объект:</span> {selectedOrder.propertyType}</p>
                  <p><span className="text-muted">Площадь:</span> {selectedOrder.area} м²</p>
                  <p><span className="text-muted">Тип:</span> {selectedOrder.cleaningType}</p>
                  <p><span className="text-muted">Периодичность:</span> {selectedOrder.frequency}</p>
                </div>
                {selectedOrder.extraServices?.length > 0 && (
                  <p className="text-sm mt-2"><span className="text-muted">Доп. услуги:</span> {selectedOrder.extraServices.join(', ')}</p>
                )}
                <p className="text-lg font-bold mt-2 gradient-text">{selectedOrder.totalPrice?.toLocaleString('ru-RU')} ₽</p>
              </div>

              {selectedOrder.comment && (
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted mb-1">Комментарий</p>
                  <p className="text-sm">{selectedOrder.comment}</p>
                </div>
              )}

              <div className="border-t border-border pt-4">
                <p className="text-sm text-muted mb-3">Изменить статус</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(statusConfig).map(([key, config]) => {
                    const Icon = config.icon
                    return (
                      <button
                        key={key}
                        onClick={() => updateStatus(selectedOrder.id, key)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          selectedOrder.status === key
                            ? `${config.bg} ${config.color}`
                            : 'bg-muted-light text-muted hover:bg-muted-light/80'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        {config.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
