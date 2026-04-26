'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileText, Users, CheckCircle, Clock, TrendingUp, Star, CalendarDays, ExternalLink } from 'lucide-react'

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  new: { label: 'Новая', color: 'text-primary', bg: 'bg-primary/10' },
  processing: { label: 'В обработке', color: 'text-warning', bg: 'bg-warning/10' },
  confirmed: { label: 'Подтверждена', color: 'text-secondary', bg: 'bg-secondary/10' },
  completed: { label: 'Выполнена', color: 'text-success', bg: 'bg-success/10' },
  cancelled: { label: 'Отменена', color: 'text-error', bg: 'bg-error/10' },
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    newOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
  })
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [recentReviews, setRecentReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/orders').then(r => r.json()),
      fetch('/api/reviews?all=true').then(r => r.json()),
    ]).then(([ordersData, reviewsData]) => {
      const orders = ordersData.orders || []
      const reviews = reviewsData.reviews || []

      setStats({
        totalOrders: orders.length,
        newOrders: orders.filter((o: any) => o.status === 'new').length,
        completedOrders: orders.filter((o: any) => o.status === 'completed').length,
        totalRevenue: orders.reduce((sum: number, o: any) => sum + (o.totalPrice || 0), 0),
      })

      setRecentOrders(orders.slice(0, 5))
      setRecentReviews(reviews.slice(0, 5))
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const statCards = [
    { label: 'Всего заявок', value: stats.totalOrders, icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Новые заявки', value: stats.newOrders, icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
    { label: 'Выполнено', value: stats.completedOrders, icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Общая выручка', value: `${stats.totalRevenue.toLocaleString('ru-RU')} ₽`, icon: TrendingUp, color: 'text-secondary', bg: 'bg-secondary/10' },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted">Загрузка данных...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Дашборд</h1>
          <p className="text-muted">Обзор активности и статистики</p>
        </div>
        <Link href="/admin/orders" className="btn-secondary inline-flex gap-2 text-sm">
          <ExternalLink className="w-4 h-4" />
          Все заявки
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="bg-white rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-primary" />
            Последние заявки
          </h2>
          {recentOrders.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-10 h-10 text-muted/30 mx-auto mb-3" />
              <p className="text-muted text-sm">Заявок пока нет</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order) => {
                const status = statusConfig[order.status] || statusConfig.new
                return (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-xl bg-muted-light/50 hover:bg-muted-light transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{order.name}</p>
                      <p className="text-xs text-muted">{order.phone} · {new Date(order.createdAt).toLocaleDateString('ru-RU')}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <span className="text-sm font-semibold">{order.totalPrice?.toLocaleString('ru-RU')} ₽</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Recent Reviews */}
        <div className="bg-white rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-warning" />
            Последние отзывы
          </h2>
          {recentReviews.length === 0 ? (
            <div className="text-center py-8">
              <Star className="w-10 h-10 text-muted/30 mx-auto mb-3" />
              <p className="text-muted text-sm">Отзывов пока нет</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentReviews.map((review) => (
                <div key={review.id} className="p-3 rounded-xl bg-muted-light/50">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">{review.name}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-warning fill-warning' : 'text-muted/30'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted line-clamp-2">{review.text}</p>
                  <p className="text-[10px] text-muted mt-1">{new Date(review.createdAt).toLocaleDateString('ru-RU')}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
