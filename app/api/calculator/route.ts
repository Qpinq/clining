import { NextRequest, NextResponse } from 'next/server'
import { calculatePrice } from '@/lib/constants'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { propertyType, area, cleaningType, extraServices, frequency } = body

    const price = calculatePrice(propertyType, area, cleaningType, extraServices, frequency)

    return NextResponse.json({ price })
  } catch {
    return NextResponse.json(
      { error: 'Ошибка при расчёте стоимости' },
      { status: 500 }
    )
  }
}
