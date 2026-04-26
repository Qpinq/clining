import { z } from 'zod'

export const contactMessageSchema = z.object({
  name: z.string().min(1, 'Имя обязательно').max(100, 'Имя слишком длинное'),
  email: z.string().email('Некорректный email').max(255, 'Email слишком длинный'),
  message: z.string().min(1, 'Сообщение обязательно').max(5000, 'Сообщение слишком длинное'),
})

export const orderSchema = z.object({
  name: z.string().min(1, 'Имя обязательно').max(100, 'Имя слишком длинное'),
  phone: z.string().min(5, 'Телефон обязателен').regex(/^[\d\s\-\+\(\)]{5,20}$/, 'Некорректный формат телефона'),
  email: z.string().email('Некорректный email').max(255).optional().or(z.literal('')),
  address: z.string().max(500).optional().or(z.literal('')),
  date: z.string().max(50).optional().or(z.literal('')),
  comment: z.string().max(2000).optional().or(z.literal('')),
  serviceType: z.string().min(1, 'Тип услуги обязателен'),
  propertyType: z.string().min(1, 'Тип помещения обязателен'),
  area: z.coerce.number().positive('Площадь должна быть больше 0'),
  cleaningType: z.string().min(1, 'Тип уборки обязателен'),
  extraServices: z.array(z.string()).default([]),
  frequency: z.string().min(1, 'Периодичность обязательна'),
  totalPrice: z.coerce.number().positive('Цена должна быть больше 0'),
})

export const blogPostSchema = z.object({
  title: z.string().min(1, 'Заголовок обязателен').max(255, 'Заголовок слишком длинный'),
  slug: z.string().min(1, 'Slug обязателен').max(255).regex(/^[a-z0-9-]+$/, 'Slug должен содержать только строчные латинские буквы, цифры и дефис'),
  excerpt: z.string().max(500).optional().or(z.literal('')),
  content: z.string().min(1, 'Содержание обязательно'),
  coverImage: z.string().url('Некорректный URL').optional().or(z.literal('')),
  category: z.string().min(1, 'Категория обязательна').max(100),
  author: z.string().max(100).optional().or(z.literal('')),
  isPublished: z.boolean().default(false),
})

export const serviceSchema = z.object({
  name: z.string().min(1, 'Название обязательно').max(255),
  description: z.string().max(2000).optional().or(z.literal('')),
  priceFrom: z.coerce.number().positive().optional().or(z.literal(null)),
  priceTo: z.coerce.number().positive().optional().or(z.literal(null)),
  pricePerM2: z.coerce.number().positive().optional().or(z.literal(null)),
  icon: z.string().max(50).optional().or(z.literal(null)),
  category: z.string().min(1, 'Категория обязательна').max(100),
  isActive: z.boolean().default(true),
})

export const reviewSchema = z.object({
  name: z.string().min(1, 'Имя обязательно').max(100),
  text: z.string().min(1, 'Текст обязателен').max(2000),
  rating: z.coerce.number().int().min(1).max(5),
  image: z.string().url().optional().or(z.literal('')),
  isPublished: z.boolean().default(false),
})

export const portfolioSchema = z.object({
  title: z.string().min(1, 'Название обязательно').max(255),
  description: z.string().max(1000).optional().or(z.literal('')),
  beforeImage: z.string().min(1, 'Изображение "до" обязательно'),
  afterImage: z.string().min(1, 'Изображение "после" обязательно'),
  category: z.string().min(1, 'Категория обязательна').max(100),
  area: z.coerce.number().positive().optional().or(z.literal(null)),
  address: z.string().max(255).optional().or(z.literal('')),
  cleaningType: z.string().max(100).optional().or(z.literal('')),
})

export const pageContentSchema = z.object({
  page: z.string().min(1, 'Страница обязательна').max(100),
  section: z.string().min(1, 'Секция обязательна').max(100),
  key: z.string().min(1, 'Ключ обязателен').max(100),
  value: z.string().default(''),
  type: z.string().max(50).default('text'),
})

export const calculatorSettingSchema = z.object({
  key: z.string().min(1, 'Ключ обязателен').max(100),
  value: z.coerce.number(),
})

export function validateSchema<T>(schema: z.ZodType<T>, data: unknown): { success: true; data: T } | { success: false; errors: string[] } {
  try {
    const parsed = schema.parse(data)
    return { success: true, data: parsed }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error.issues.map((issue) => issue.message) }
    }
    return { success: false, errors: ['Неизвестная ошибка валидации'] }
  }
}
