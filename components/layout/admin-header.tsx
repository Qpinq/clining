'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  X,
  LogOut,
  User,
  Shield,
  LayoutDashboard,
  FileText,
  Star,
  Image as ImageIcon,
  Settings,
  ChevronDown,
  ExternalLink,
  LogIn,
  FileText as FileTextIcon,
  Mail,
} from 'lucide-react'

const adminNavItems = [
  { href: '/admin/dashboard', label: 'Дашборд', icon: LayoutDashboard },
  { href: '/admin/orders', label: 'Заявки', icon: FileText },
  { href: '/admin/services', label: 'Услуги', icon: Settings },
  { href: '/admin/reviews', label: 'Отзывы', icon: Star },
  { href: '/admin/portfolio', label: 'Портфолио', icon: ImageIcon },
  { href: '/admin/messages', label: 'Сообщения', icon: Mail },
  { href: '/admin/content', label: 'Контент', icon: FileTextIcon },
  { href: '/admin/settings', label: 'Настройки', icon: Settings },
]

export function AdminHeader() {
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    fetch('/api/auth/login', { credentials: 'same-origin' })
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          setUser(data.user)
        } else {
          router.push('/admin/login')
        }
      })
  }, [router])

  const handleLogout = async () => {
    await fetch('/api/auth/login', { method: 'DELETE', credentials: 'same-origin' })
    router.push('/admin/login')
  }

  const currentPage = adminNavItems.find(item => pathname?.startsWith(item.href))

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border/50 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Page Title */}
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-md"
              >
                <Shield className="w-4 h-4 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 leading-tight">CleanPro</span>
                <span className="text-[10px] font-medium text-muted tracking-wider uppercase leading-tight">Admin Panel</span>
              </div>
            </Link>

            {/* Breadcrumb-like page indicator */}
            {currentPage && (
              <div className="hidden sm:flex items-center gap-2 pl-4 border-l border-border/50">
                <currentPage.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">{currentPage.label}</span>
              </div>
            )}
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {adminNavItems.map((item) => {
              const isActive = pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-primary bg-primary/8'
                      : 'text-foreground/60 hover:text-foreground hover:bg-muted-light'
                  }`}
                >
                  <item.icon className="w-4 h-4 inline mr-1.5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Right: User Menu + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted hover:text-foreground hover:bg-muted-light transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Сайт
            </Link>

            {/* User Dropdown */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-xl hover:bg-muted-light transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-foreground leading-tight">{user.name}</p>
                    <p className="text-[10px] text-muted leading-tight">{user.role}</p>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40"
                        onClick={() => setUserDropdownOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-border/50 z-50 overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-border/50">
                          <p className="text-sm font-semibold text-foreground">{user.name}</p>
                          <p className="text-xs text-muted">{user.email || user.role}</p>
                        </div>
                        <div className="py-1">
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false)
                              router.push('/admin/settings')
                            }}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground/70 hover:bg-muted-light hover:text-foreground transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            Настройки
                          </button>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-error hover:bg-error/5 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            Выйти
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted-light transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-border/50 bg-white"
          >
            <nav className="container-custom py-3 flex flex-col gap-0.5">
              {adminNavItems.map((item, index) => {
                const isActive = pathname.startsWith(item.href)
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-primary bg-primary/8'
                          : 'text-foreground/70 hover:text-foreground hover:bg-muted-light'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
              <div className="mt-2 pt-2 border-t border-border/50 flex flex-col gap-0.5">
                <Link
                  href="/"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted-light transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ExternalLink className="w-4 h-4" />
                  Перейти на сайт
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleLogout()
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-error hover:bg-error/5 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Выйти
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
