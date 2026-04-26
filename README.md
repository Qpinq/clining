# CleanPro — Клининговый сервис

## Описание
Профессиональный клининговый сервис с онлайн-калькулятором стоимости уборки. Сайт для компании CleanPro, работающей в Москве.

## Стек технологий

### Фреймворк и язык
- **Next.js 16.2.4** — фреймворк (App Router)
- **React 19.2.4** — UI-библиотека
- **TypeScript 5** — типизация

### База данных и ORM
- **Prisma 7.8.0** — ORM
- **SQLite** — база данных (`dev.db`)
- **@prisma/adapter-better-sqlite3** — адаптер для SQLite

### Стили и UI
- **Tailwind CSS 4** — CSS-фреймворк
- **Framer Motion 12.38.0** — анимации
- **Lucide React 1.8.0** — иконки
- **clsx + tailwind-merge** — утилиты для классов

### Валидация и безопасность
- **Zod 4.3.6** — валидация данных
- **bcryptjs 3.0.3** — хеширование паролей

### Инструменты разработки
- **ESLint 9** — линтер
- **tsx 4.21.0** — запуск TypeScript-скриптов

## Структура проекта

```
clining/
├── app/                      # Next.js App Router
│   ├── (public)/             # Публичные маршруты
│   ├── about/                # О компании
│   ├── admin/                # Админ-панель (защищена middleware)
│   ├── api/                  # API-маршруты
│   ├── blog/                 # Блог
│   ├── calculator/           # Калькулятор стоимости
│   ├── contacts/             # Контакты
│   ├── portfolio/            # Портфолио работ
│   ├── privacy/              # Политика конфиденциальности
│   ├── reviews/              # Отзывы
│   ├── services/             # Услуги
│   ├── terms/                # Условия использования
│   ├── thank-you/            # Страница благодарности
│   ├── layout.tsx            # Корневой лейаут
│   ├── page.tsx              # Главная страница
│   └── globals.css           # Глобальные стили
├── components/               # React-компоненты
├── lib/                      # Утилиты и конфигурации
│   ├── auth.ts               # Аутентификация
│   ├── constants.ts          # Константы
│   ├── db.ts                 # Подключение к БД
│   ├── utils.ts              # Утилиты
│   └── validation.ts         # Zod-схемы валидации
├── prisma/                   # Prisma ORM
│   ├── schema.prisma         # Схема базы данных
│   └── seed.ts               # Сидирование данных
├── types/                    # TypeScript-типы
├── public/                   # Статические файлы
├── middleware.ts             # Next.js middleware (авторизация)
├── next.config.ts            # Конфигурация Next.js
├── tsconfig.json             # Конфигурация TypeScript
├── postcss.config.mjs        # Конфигурация PostCSS
├── eslint.config.mjs         # Конфигурация ESLint
└── dev.db                    # SQLite база данных
```

## Модели базы данных

| Модель | Описание |
|--------|----------|
| `Order` | Заказы на уборку |
| `Service` | Услуги клининга |
| `Review` | Отзывы клиентов |
| `Portfolio` | Портфолио работ (до/после) |
| `User` | Пользователи админ-панели |
| `CalculatorSetting` | Настройки калькулятора |
| `ContactMessage` | Сообщения из формы контактов |
| `PageContent` | Контент страниц (CMS) |
| `BlogPost` | Статьи блога |

## Основные функции

- **Онлайн-калькулятор** — расчёт стоимости уборки по параметрам
- **Админ-панель** — управление заказами, услугами, отзывами, блогом
- **Аутентификация** — защита админ-маршрутов через cookies + middleware
- **SEO** — метаданные, Open Graph, Twitter Cards, sitemap, robots.txt
- **Адаптивный дизайн** — Tailwind CSS + Framer Motion анимации
- **Формы обратной связи** — валидация через Zod

## Команды

```bash
npm run dev      # Запуск сервера разработки
npm run build    # Сборка проекта
npm run start    # Запуск production-сервера
npm run lint     # Проверка кода
npm run seed     # Сидирование базы данных
```

## URL
- Сайт: `https://cleanpro.ru`
- Локально: `http://localhost:3000`
- Админка: `/admin` (требует авторизации)
- Логин: `/admin/login`
