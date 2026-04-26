import Link from 'next/link'
import { Sparkles, Phone, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  services: [
    { label: 'Поддерживающая уборка', href: '/services' },
    { label: 'Генеральная уборка', href: '/services' },
    { label: 'Уборка после ремонта', href: '/services' },
    { label: 'Химчистка мебели', href: '/services' },
    { label: 'Мытьё окон', href: '/services' },
  ],
  company: [
    { label: 'О компании', href: '/about' },
    { label: 'Портфолио', href: '/portfolio' },
    { label: 'Отзывы', href: '/reviews' },
    { label: 'Блог', href: '/blog' },
    { label: 'Контакты', href: '/contacts' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">CleanPro</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Профессиональный клининг для квартир, домов и коммерческих помещений. Работаем с 2018 года.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.28-.02-.12.03-2.02 1.28-5.69 3.77-.54.37-1.03.55-1.47.54-.48-.01-1.41-.27-2.1-.5-.85-.28-1.52-.43-1.46-.9.03-.25.38-.5 1.04-.76 4.09-1.78 6.82-2.95 8.19-3.52 3.9-1.62 4.71-1.9 5.24-1.91.12 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.04 14.94c-.28.28-.64.42-1.02.42-.38 0-.74-.14-1.02-.42l-1.96-1.96c-.28-.28-.42-.64-.42-1.02 0-.38.14-.74.42-1.02l.98-.98c.14-.14.14-.36 0-.5l-.98-.98c-.28-.28-.64-.42-1.02-.42-.38 0-.74.14-1.02.42l-1.96 1.96c-.28.28-.42.64-.42 1.02 0 .38.14.74.42 1.02l1.96 1.96c.28.28.64.42 1.02.42.38 0 .74-.14 1.02-.42l.98-.98c.14-.14.36-.14.5 0l.98.98c.28.28.42.64.42 1.02 0 .38-.14.74-.42 1.02z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm-1-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5 7h-2v-3c0-.55-.45-1-1-1s-1 .45-1 1v3h-2v-6h2v1c.33-.67 1-1 1.5-1 1.1 0 2 .9 2 2v4z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">Услуги</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">Компания</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+78001234567" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm">
                  <Phone className="w-4 h-4 text-primary" />
                  +7 (800) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:info@cleanpro.ru" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors text-sm">
                  <Mail className="w-4 h-4 text-primary" />
                  info@cleanpro.ru
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-slate-400 text-sm">
                  <MapPin className="w-4 h-4 text-primary" />
                  г. Москва, ул. Примерная, д. 1
                </span>
              </li>
              <li className="pt-2 text-slate-500 text-xs">
                Пн-Вс: 8:00 - 22:00
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} CleanPro. Все права защищены.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Условия использования</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
