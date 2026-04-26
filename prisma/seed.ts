import { PrismaClient } from '@prisma/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import bcrypt from 'bcryptjs'

import path from 'path'

const dbPath = path.resolve(process.cwd(), 'dev.db')
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` })
const prisma = new PrismaClient({ adapter })

async function main() {
  const adminPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@cleanpro.ru' },
    update: {},
    create: {
      email: 'admin@cleanpro.ru',
      password: adminPassword,
      role: 'admin',
      name: 'Администратор',
    },
  })

  const managerPassword = await bcrypt.hash('manager123', 10)
  await prisma.user.upsert({
    where: { email: 'manager@cleanpro.ru' },
    update: {},
    create: {
      email: 'manager@cleanpro.ru',
      password: managerPassword,
      role: 'manager',
      name: 'Менеджер',
    },
  })

  const services = [
    {
      id: 'regular',
      name: 'Поддерживающая уборка',
      description: 'Регулярная уборка квартиры или офиса: протирка пыли, мытьё полов, уборка санузлов',
      priceFrom: 120,
      priceTo: 140,
      icon: 'sparkles',
      category: 'apartment',
      isActive: true,
    },
    {
      id: 'general',
      name: 'Генеральная уборка',
      description: 'Глубокая уборка всех помещений, включая труднодоступные места',
      priceFrom: 180,
      priceTo: 280,
      icon: 'star',
      category: 'apartment',
      isActive: true,
    },
    {
      id: 'after-repair',
      name: 'Уборка после ремонта',
      description: 'Удаление строительной пыли, цемента, клея. Полная подготовка к заселению',
      priceFrom: 240,
      priceTo: 400,
      icon: 'hammer',
      category: 'apartment',
      isActive: true,
    },
    {
      id: 'windows',
      name: 'Мытьё окон',
      description: 'Мытьё окон, рам, подоконников и москитных сеток',
      priceFrom: 500,
      icon: 'droplets',
      category: 'extra',
      isActive: true,
    },
    {
      id: 'dry-cleaning',
      name: 'Химчистка мебели и ковров',
      description: 'Профессиональная химчистка диванов, кресел, ковровых покрытий',
      priceFrom: 1000,
      priceTo: 1500,
      icon: 'sofa',
      category: 'extra',
      isActive: true,
    },
    {
      id: 'office',
      name: 'Уборка офисов',
      description: 'Ежедневная или генеральная уборка офисных помещений',
      priceFrom: 100,
      priceTo: 130,
      icon: 'building',
      category: 'commercial',
      isActive: true,
    },
    {
      id: 'restaurant',
      name: 'Уборка ресторанов и кафе',
      description: 'Комплексная уборка залов, кухонь и подсобных помещений',
      priceFrom: 130,
      priceTo: 160,
      icon: 'utensils-crossed',
      category: 'commercial',
      isActive: true,
    },
    {
      id: 'house',
      name: 'Уборка частных домов',
      description: 'Уборка дома, включая придомовую территорию',
      priceFrom: 140,
      priceTo: 200,
      icon: 'home',
      category: 'house',
      isActive: true,
    },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: service.id },
      update: {},
      create: service,
    })
  }

  const reviews = [
    {
      id: '1',
      name: 'Анна Петрова',
      text: 'Заказывала генеральную уборку 3-комнатной квартиры. Ребята приехали вовремя, работали быстро и качественно. Очень довольна результатом!',
      rating: 5,
      isPublished: true,
    },
    {
      id: '2',
      name: 'Дмитрий Козлов',
      text: 'Пользуемся услугами CleanPro для уборки офиса уже полгода. Всегда чисто, персонал вежливый. Рекомендую!',
      rating: 5,
      isPublished: true,
    },
    {
      id: '3',
      name: 'Елена Сидорова',
      text: 'Делали химчистку дивана и ковра. Пятна, которые я считала безнадёжными, полностью исчезли. Спасибо!',
      rating: 4,
      isPublished: true,
    },
    {
      id: '4',
      name: 'Игорь Морозов',
      text: 'Уборка после ремонта — это было что-то! Думал, сам не справлюсь, но CleanPro всё сделали за пару часов.',
      rating: 5,
      isPublished: true,
    },
    {
      id: '5',
      name: 'Мария Волкова',
      text: 'Калькулятор на сайте очень удобный — сразу видно цену. Заказала, приехали в тот же день. Всё отлично!',
      rating: 5,
      isPublished: true,
    },
  ]

  for (const review of reviews) {
    await prisma.review.upsert({
      where: { id: review.id },
      update: {},
      create: review,
    })
  }

  const portfolio = [
    {
      id: '1',
      title: 'Генеральная уборка квартиры',
      description: 'Полная генеральная уборка 3-комнатной квартиры, 85 м²',
      beforeImage: 'https://images.unsplash.com/photo-1527515637462-cff94eebd21f?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      category: 'apartment',
      area: 85,
      cleaningType: 'Генеральная уборка',
    },
    {
      id: '2',
      title: 'Уборка офиса после ремонта',
      description: 'Удаление строительной пыли, мытьё полов и окон, 200 м²',
      beforeImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop',
      category: 'office',
      area: 200,
      cleaningType: 'После ремонта',
    },
    {
      id: '3',
      title: 'Химчистка мебели',
      description: 'Глубокая химчистка дивана и кресел',
      beforeImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
      category: 'apartment',
      cleaningType: 'Химчистка',
    },
    {
      id: '4',
      title: 'Уборка ресторана',
      description: 'Комплексная уборка зала и кухни ресторана, 150 м²',
      beforeImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop',
      category: 'restaurant',
      area: 150,
      cleaningType: 'Стандартная уборка',
    },
    {
      id: '5',
      title: 'Уборка частного дома',
      description: 'Генеральная уборка дома с придомовой территорией, 250 м²',
      beforeImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      category: 'house',
      area: 250,
      cleaningType: 'Генеральная уборка',
    },
    {
      id: '6',
      title: 'Мытьё окон',
      description: 'Мытьё окон в квартире на 10 этаже, включая рамы и подоконники',
      beforeImage: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=600&h=400&fit=crop',
      afterImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
      category: 'apartment',
      cleaningType: 'Мытьё окон',
    },
  ]

  for (const item of portfolio) {
    await prisma.portfolio.upsert({
      where: { id: item.id },
      update: {},
      create: item,
    })
  }

  const calcSettings = [
    { key: 'price_apartment-1', value: 120 },
    { key: 'price_apartment-2', value: 120 },
    { key: 'price_apartment-3', value: 120 },
    { key: 'price_house', value: 140 },
    { key: 'price_office', value: 100 },
    { key: 'price_restaurant', value: 130 },
    { key: 'price_other', value: 120 },
    { key: 'coeff_maintenance', value: 0.8 },
    { key: 'coeff_standard', value: 1.0 },
    { key: 'coeff_general', value: 1.5 },
    { key: 'coeff_after-repair', value: 2.0 },
    { key: 'extra_windows', value: 500 },
    { key: 'extra_fridge', value: 300 },
    { key: 'extra_oven', value: 400 },
    { key: 'extra_sofa', value: 1500 },
    { key: 'extra_carpet', value: 1000 },
    { key: 'extra_trash', value: 500 },
    { key: 'extra_ironing', value: 300 },
    { key: 'extra_dishes', value: 200 },
    { key: 'freq_once', value: 0 },
    { key: 'freq_weekly', value: 10 },
    { key: 'freq_biweekly', value: 5 },
    { key: 'freq_monthly', value: 3 },
  ]

  for (const setting of calcSettings) {
    await prisma.calculatorSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    })
  }

  const pageContent = [
    // Главная — Hero
    { page: 'home', section: 'hero', key: 'badge', value: 'Профессиональный клининг в Москве', type: 'text' },
    { page: 'home', section: 'hero', key: 'title_1', value: 'Чистота без хлопот —', type: 'text' },
    { page: 'home', section: 'hero', key: 'title_2', value: 'рассчитайте стоимость за 30 секунд', type: 'text' },
    { page: 'home', section: 'hero', key: 'description', value: 'Калькулятор стоимости, онлайн-заявка, выезд в день обращения. Работаем с квартирами, домами и коммерческими помещениями.', type: 'text' },
    { page: 'home', section: 'hero', key: 'cta_primary', value: 'Рассчитать стоимость', type: 'text' },
    { page: 'home', section: 'hero', key: 'cta_secondary', value: 'Наши услуги', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_1_value', value: '5000+', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_1_label', value: 'Убрано объектов', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_2_value', value: '98%', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_2_label', value: 'Довольных клиентов', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_3_value', value: '6 лет', type: 'text' },
    { page: 'home', section: 'hero', key: 'stat_3_label', value: 'На рынке', type: 'text' },
    // Главная — Преимущества
    { page: 'home', section: 'advantages', key: 'title', value: 'Почему выбирают нас', type: 'text' },
    { page: 'home', section: 'advantages', key: 'description', value: 'CleanPro — это не просто уборка, а комплексный подход к чистоте вашего пространства', type: 'text' },
    // Главная — CTA
    { page: 'home', section: 'cta', key: 'title', value: 'Готовы к идеальной чистоте?', type: 'text' },
    { page: 'home', section: 'cta', key: 'description', value: 'Рассчитайте стоимость уборки за 30 секунд и оставьте заявку прямо сейчас', type: 'text' },
    { page: 'home', section: 'cta', key: 'button_text', value: 'Рассчитать стоимость', type: 'text' },
    // О компании
    { page: 'about', section: 'hero', key: 'title', value: 'О компании CleanPro', type: 'text' },
    { page: 'about', section: 'hero', key: 'subtitle', value: 'Мы делаем ваш мир чище с 2018 года', type: 'text' },
    { page: 'about', section: 'hero', key: 'description', value: 'CleanPro — это команда профессионалов, которая специализируется на всех видах клининговых услуг. Мы работаем с частными клиентами, управляющими компаниями, офисами, ресторанами и магазинами. Наша миссия — сделать чистоту доступной и удобной для каждого.', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_1_value', value: '5000+', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_1_label', value: 'Убрано объектов', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_2_value', value: '98%', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_2_label', value: 'Довольных клиентов', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_3_value', value: '50+', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_3_label', value: 'Сотрудников', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_4_value', value: '6 лет', type: 'text' },
    { page: 'about', section: 'hero', key: 'stat_4_label', value: 'На рынке', type: 'text' },
    { page: 'about', section: 'values', key: 'title', value: 'Наши ценности', type: 'text' },
    { page: 'about', section: 'team', key: 'title', value: 'Наша команда', type: 'text' },
    // Контакты
    { page: 'contacts', section: 'hero', key: 'title', value: 'Свяжитесь с нами', type: 'text' },
    { page: 'contacts', section: 'hero', key: 'subtitle', value: 'Мы всегда готовы ответить на ваши вопросы и помочь с выбором услуги', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'phone_label', value: 'Телефон', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'phone_value', value: '+7 (800) 123-45-67', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'phone_note', value: 'Бесплатно по России', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'email_label', value: 'Email', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'email_value', value: 'info@cleanpro.ru', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'email_note', value: 'Ответим в течение часа', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'address_label', value: 'Адрес', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'address_value', value: 'г. Москва, ул. Примерная, д. 1', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'address_note', value: 'м. Чистые пруды, 5 мин пешком', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'schedule_label', value: 'График работы', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'schedule_value', value: 'Пн-Вс: 8:00 - 22:00', type: 'text' },
    { page: 'contacts', section: 'contact', key: 'schedule_note', value: 'Без выходных и праздников', type: 'text' },
    { page: 'contacts', section: 'form', key: 'title', value: 'Напишите нам', type: 'text' },
    { page: 'contacts', section: 'form', key: 'name_placeholder', value: 'Ваше имя', type: 'text' },
    { page: 'contacts', section: 'form', key: 'email_placeholder', value: 'email@example.com', type: 'text' },
    { page: 'contacts', section: 'form', key: 'message_placeholder', value: 'Ваш вопрос или пожелание...', type: 'text' },
    { page: 'contacts', section: 'form', key: 'submit_text', value: 'Отправить сообщение', type: 'text' },
    { page: 'contacts', section: 'form', key: 'sending_text', value: 'Отправка...', type: 'text' },
    { page: 'contacts', section: 'form', key: 'success_title', value: 'Сообщение отправлено!', type: 'text' },
    { page: 'contacts', section: 'form', key: 'success_text', value: 'Мы свяжемся с вами в ближайшее время', type: 'text' },
  ]

  for (const item of pageContent) {
    await prisma.pageContent.upsert({
      where: {
        page_section_key: {
          page: item.page,
          section: item.section,
          key: item.key,
        },
      },
      update: {},
      create: item,
    })
  }

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
