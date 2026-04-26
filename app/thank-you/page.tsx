'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle, Home, Calculator } from 'lucide-react'

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center max-w-lg mx-auto px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-success" />
        </motion.div>

        <h1 className="heading-2 mb-4">Заявка принята!</h1>
        <p className="text-body mb-8">
          Спасибо за обращение в CleanPro. Наш менеджер свяжется с вами в ближайшее время для уточнения деталей.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary inline-flex gap-2">
            <Home className="w-4 h-4" />
            На главную
          </Link>
          <Link href="/calculator" className="btn-secondary inline-flex gap-2">
            <Calculator className="w-4 h-4" />
            Рассчитать ещё раз
          </Link>
        </div>
      </div>
    </div>
  )
}
