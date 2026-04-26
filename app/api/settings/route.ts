import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const settings = await prisma.calculatorSetting.findMany()
    const settingsMap: Record<string, number> = {}
    settings.forEach(s => { settingsMap[s.key] = s.value })
    return NextResponse.json({ settings: settingsMap })
  } catch {
    return NextResponse.json({ error: 'Ошибка при получении настроек' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const updates = body.settings as { key: string; value: number }[]

    const results = await Promise.all(
      updates.map(({ key, value }) =>
        prisma.calculatorSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        })
      )
    )

    return NextResponse.json({ success: true, settings: results })
  } catch {
    return NextResponse.json({ error: 'Ошибка при сохранении настроек' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { key, value } = body

    const setting = await prisma.calculatorSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    })

    return NextResponse.json({ success: true, setting })
  } catch {
    return NextResponse.json({ error: 'Ошибка при обновлении настройки' }, { status: 500 })
  }
}
