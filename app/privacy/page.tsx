import { Section, SectionTitle } from '@/components/ui/section'

export default function PrivacyPage() {
  return (
    <Section>
      <div className="container-custom max-w-3xl">
        <SectionTitle>Политика конфиденциальности</SectionTitle>

        <div className="prose prose-lg max-w-none mt-8 text-muted leading-relaxed space-y-6">
          <p>Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта CleanPro.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">1. Какие данные мы собираем</h2>
          <p>Мы собираем следующие данные:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Имя и контактный телефон — при оставлении заявки</li>
            <li>Email — при отправке сообщения через форму обратной связи</li>
            <li>Адрес объекта — для расчёта стоимости уборки</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">2. Цели обработки данных</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Обработка и выполнение заявок на уборку</li>
            <li>Связь с клиентом для уточнения деталей</li>
            <li>Улучшение качества обслуживания</li>
          </ul>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">3. Защита данных</h2>
          <p>Мы принимаем необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, утраты или изменения.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">4. Передача данных третьим лицам</h2>
          <p>Мы не передаём персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.</p>

          <h2 className="text-xl font-bold text-foreground mt-8 mb-4">5. Контакты</h2>
          <p>По вопросам, связанным с обработкой персональных данных, обращайтесь:</p>
          <p>
            Email: <a href="mailto:info@cleanpro.ru" className="text-primary hover:underline">info@cleanpro.ru</a><br />
            Телефон: <a href="tel:+78001234567" className="text-primary hover:underline">+7 (800) 123-45-67</a>
          </p>
        </div>
      </div>
    </Section>
  )
}
