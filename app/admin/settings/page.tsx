'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { PROPERTY_TYPES, CLEANING_TYPES, EXTRA_SERVICES, FREQUENCY_OPTIONS } from '@/lib/constants'
import { Settings, DollarSign, Percent, Save, CheckCircle, Loader2 } from 'lucide-react'

interface PriceSetting { id: string; name: string; pricePerM2: number }
interface CoeffSetting { id: string; name: string; coefficient: number }
interface ExtraSetting { id: string; name: string; price: number }
interface FreqSetting { id: string; name: string; discount: number }

export default function AdminSettingsPage() {
  const [prices, setPrices] = useState<PriceSetting[]>(
    PROPERTY_TYPES.map((t) => ({ id: t.id, name: t.name, pricePerM2: t.pricePerM2 }))
  )
  const [coeffs, setCoeffs] = useState<CoeffSetting[]>(
    CLEANING_TYPES.map((t) => ({ id: t.id, name: t.name, coefficient: t.coefficient }))
  )
  const [extras, setExtras] = useState<ExtraSetting[]>(
    EXTRA_SERVICES.map((s) => ({ id: s.id, name: s.name, price: s.price }))
  )
  const [freqs, setFreqs] = useState<FreqSetting[]>(
    FREQUENCY_OPTIONS.map((f) => ({ id: f.id, name: f.name, discount: f.discount }))
  )

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        const s = data.settings || {}
        if (Object.keys(s).length > 0) {
          setPrices((prev) =>
            prev.map((p) => ({
              ...p,
              pricePerM2: s[`price_${p.id}`] !== undefined ? s[`price_${p.id}`] : p.pricePerM2,
            }))
          )
          setCoeffs((prev) =>
            prev.map((c) => ({
              ...c,
              coefficient: s[`coeff_${c.id}`] !== undefined ? s[`coeff_${c.id}`] : c.coefficient,
            }))
          )
          setExtras((prev) =>
            prev.map((e) => ({
              ...e,
              price: s[`extra_${e.id}`] !== undefined ? s[`extra_${e.id}`] : e.price,
            }))
          )
          setFreqs((prev) =>
            prev.map((f) => ({
              ...f,
              discount: s[`freq_${f.id}`] !== undefined ? s[`freq_${f.id}`] : f.discount,
            }))
          )
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)

    const settings = [
      ...prices.map((p) => ({ key: `price_${p.id}`, value: p.pricePerM2 })),
      ...coeffs.map((c) => ({ key: `coeff_${c.id}`, value: c.coefficient })),
      ...extras.map((e) => ({ key: `extra_${e.id}`, value: e.price })),
      ...freqs.map((f) => ({ key: `freq_${f.id}`, value: f.discount })),
    ]

    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      })
      if (res.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
      }
    } catch {
      alert('Ошибка при сохранении настроек')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted">Загрузка настроек...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Настройки цен</h1>
          <p className="text-muted">Управление ценами, коэффициентами и скидками калькулятора</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary inline-flex gap-2 disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saved ? (
            <CheckCircle className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? 'Сохранение...' : saved ? 'Сохранено!' : 'Сохранить'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Property Prices */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Цена за м² по типу объекта
            </h2>
            <div className="space-y-3">
              {prices.map((price) => (
                <div key={price.id} className="flex items-center justify-between">
                  <span className="text-sm">{price.name}</span>
                  <input
                    type="number"
                    value={price.pricePerM2}
                    onChange={(e) =>
                      setPrices((prev) =>
                        prev.map((p) =>
                          p.id === price.id ? { ...p, pricePerM2: Number(e.target.value) } : p
                        )
                      )
                    }
                    className="w-24 px-3 py-2 rounded-lg border border-border text-right text-sm input-field"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Cleaning Coefficients */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              Коэффициенты типа уборки
            </h2>
            <div className="space-y-3">
              {coeffs.map((coeff) => (
                <div key={coeff.id} className="flex items-center justify-between">
                  <span className="text-sm">{coeff.name}</span>
                  <input
                    type="number"
                    step="0.1"
                    value={coeff.coefficient}
                    onChange={(e) =>
                      setCoeffs((prev) =>
                        prev.map((c) =>
                          c.id === coeff.id ? { ...c, coefficient: Number(e.target.value) } : c
                        )
                      )
                    }
                    className="w-24 px-3 py-2 rounded-lg border border-border text-right text-sm input-field"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Extra Services */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              Дополнительные услуги
            </h2>
            <div className="space-y-3">
              {extras.map((extra) => (
                <div key={extra.id} className="flex items-center justify-between">
                  <span className="text-sm">{extra.name}</span>
                  <input
                    type="number"
                    value={extra.price}
                    onChange={(e) =>
                      setExtras((prev) =>
                        prev.map((ex) =>
                          ex.id === extra.id ? { ...ex, price: Number(e.target.value) } : ex
                        )
                      )
                    }
                    className="w-24 px-3 py-2 rounded-lg border border-border text-right text-sm input-field"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Frequency Discounts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="bg-white rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Percent className="w-5 h-5 text-primary" />
              Скидки за периодичность
            </h2>
            <div className="space-y-3">
              {freqs.map((freq) => (
                <div key={freq.id} className="flex items-center justify-between">
                  <span className="text-sm">{freq.name}</span>
                  <input
                    type="number"
                    value={freq.discount}
                    onChange={(e) =>
                      setFreqs((prev) =>
                        prev.map((f) =>
                          f.id === freq.id ? { ...f, discount: Number(e.target.value) } : f
                        )
                      )
                    }
                    className="w-24 px-3 py-2 rounded-lg border border-border text-right text-sm input-field"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
