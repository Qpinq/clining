import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center">
        <div className="text-9xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-2xl font-bold mb-2">Страница не найдена</h1>
        <p className="text-muted mb-8 max-w-md mx-auto">
          К сожалению, страница, которую вы ищете, не существует или была перемещена.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary inline-flex gap-2">
            <Home className="w-4 h-4" />
            На главную
          </Link>
          <Link href="/contacts" className="btn-secondary inline-flex gap-2">
            <ArrowLeft className="w-4 h-4" />
            Связаться с нами
          </Link>
        </div>
      </div>
    </div>
  )
}
