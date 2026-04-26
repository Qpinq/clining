import { Section, SectionTitle } from '@/components/ui/section'

export default function TermsPage() {
  return (
    <Section>
      <div className="container-custom max-w-3xl">
        <SectionTitle>Условия использования</SectionTitle>

        <div className="prose prose-lg max-w-none mt-8 text-muted leading-relaxed space-y-6">
          <p>Настоящие условия использования регулируют порядок использования сайта CleanPro и его сервисов.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Общие положения</h2>
          <p>Используя данный сайт, вы соглашаетесь с настоящими условиями. Если вы не согласны, пожалуйста, не используйте сайт.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Калькулятор стоимости</h2>
          <p>Стоимость, рассчитанная с помощью онлайн-калькулятора, является ориентировочной. Окончательная цена определяется после уточнения деталей заказа менеджером.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Заявки</h2>
          <p>Оставляя заявку на сайте, вы подтверждаете достоверность указанных контактных данных и соглашаетесь на обработку персональных данных.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Ответственность</h2>
          <p>Администрация сайта не несёт ответственности за:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Невозможность доступа к сайту по техническим причинам</li>
            <li>Неточности в расчётах калькулятора</li>
            <li>Действия третьих лиц</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Изменение условий</h2>
          <p>Администрация оставляет за собой право изменять условия использования без предварительного уведомления. Актуальная версия всегда доступна на данной странице.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">6. Контакты</h2>
          <p>
            Email: <a href="mailto:info@cleanpro.ru" className="text-primary hover:underline">info@cleanpro.ru</a><br />
            Телефон: <a href="tel:+78001234567" className="text-primary hover:underline">+7 (800) 123-45-67</a>
          </p>
        </div>
      </div>
    </Section>
  )
}
