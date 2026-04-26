import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { orderSchema, validateSchema } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validation = validateSchema(orderSchema, body)

    if (!validation.success) {
      return NextResponse.json({ error: validation.errors.join(', ') }, { status: 400 })
    }

    const order = await prisma.order.create({
      data: {
        name: validation.data.name,
        phone: validation.data.phone,
        email: validation.data.email || null,
        address: validation.data.address || null,
        date: validation.data.date || null,
        comment: validation.data.comment || null,
        serviceType: validation.data.serviceType,
        propertyType: validation.data.propertyType,
        area: validation.data.area,
        cleaningType: validation.data.cleaningType,
        extraServices: JSON.stringify(validation.data.extraServices),
        frequency: validation.data.frequency,
        totalPrice: validation.data.totalPrice,
        status: 'new',
      },
    })

    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании заявки' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ orders })
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении заявок' },
      { status: 500 }
    )
  }
}
