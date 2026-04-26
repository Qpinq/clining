'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Sparkles, ChevronRight, ChevronDown, Home, Briefcase, Calculator, Image, Star, Users, FileText, MessageSquare } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Главная', icon: Home },
  { href: '/services', label: 'Услуги', icon: Briefcase },
  { href: '/calculator', label: 'Калькулятор', icon: Calculator },
  { href: '/portfolio', label: 'Портфолио', icon: Image },
  { href: '/reviews', label: 'Отзывы', icon: Star },
  { href: '/about', label: 'О нас', icon: Users },
  { href: '/blog', label: 'Блог', icon: FileText },
  { href: '/contacts', label: 'Контакты', icon: MessageSquare },
]

const visibleNavItems = navItems.slice(0, 5)
const hiddenNavItems = navItems.slice(5)

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showMoreMenu, setShowMoreMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
        <motion.div
          animate={{
            background: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.7)',
            backdropFilter: scrolled ? 'blur(20px)' : 'blur(12px)',
            boxShadow: scrolled ? '0 1px 20px rgba(0, 0, 0, 0.06)' : 'none',
          }}
          transition={{ duration: 0.3 }}
          className="border-b border-border/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-2.5 group shrink-0">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-md shadow-primary/20"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                </motion.div>
                <span className="text-lg font-bold gradient-text leading-none">CleanPro</span>
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                {visibleNavItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200"
                    >
                      <span className={`relative z-10 ${isActive ? 'text-primary' : 'text-foreground/60 hover:text-foreground'}`}>
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.div
                          layoutId="activeNav"
                          className="absolute inset-0 bg-primary/8 rounded-lg"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </Link>
                  )
                })}

                <div className="relative">
                  <button
                    onClick={() => setShowMoreMenu(!showMoreMenu)}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-foreground/60 hover:text-foreground rounded-lg transition-colors"
                  >
                    Ещё
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${showMoreMenu ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showMoreMenu && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setShowMoreMenu(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-border/50 py-2 z-50"
                        >
                          {hiddenNavItems.map((item) => {
                            const isActive = pathname === item.href
                            const Icon = item.icon
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setShowMoreMenu(false)}
                                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                                  isActive
                                    ? 'text-primary bg-primary/8 font-medium'
                                    : 'text-foreground/70 hover:text-foreground hover:bg-muted-light font-medium'
                                }`}
                              >
                                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-muted'}`} />
                                {item.label}
                              </Link>
                            )
                          })}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </nav>

              <div className="hidden lg:flex items-center gap-3">
                <a
                  href="tel:+78001234567"
                  className="flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  +7 (800) 123-45-67
                </a>
                <Link
                  href="/calculator"
                  className="btn-primary text-sm px-4 py-2"
                >
                  Рассчитать
                </Link>
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-muted-light transition-colors"
                aria-label="Открыть меню"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border/50">
                  <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-bold gradient-text">CleanPro</span>
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-muted-light transition-colors"
                    aria-label="Закрыть меню"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-1">
                    {navItems.map((item, index) => {
                      const isActive = pathname === item.href
                      const Icon = item.icon
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.04 }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                              isActive
                                ? 'text-primary bg-primary/8'
                                : 'text-foreground/70 hover:text-foreground hover:bg-muted-light'
                            }`}
                          >
                            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : 'text-muted'}`} />
                            {item.label}
                            {isActive && (
                              <ChevronRight className="w-4 h-4 ml-auto text-primary" />
                            )}
                          </Link>
                        </motion.div>
                      )
                    })}
                  </div>
                </nav>

                <div className="p-4 border-t border-border/50 space-y-3">
                  <a
                    href="tel:+78001234567"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted-light transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    +7 (800) 123-45-67
                  </a>
                  <Link
                    href="/calculator"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary text-sm text-center w-full block"
                  >
                    Рассчитать стоимость
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
