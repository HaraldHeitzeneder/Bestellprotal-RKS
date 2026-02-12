import { NextRequest, NextResponse } from "next/server"
import { orders } from "@/lib/mock-data"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return NextResponse.json({ error: "Bestellung nicht gefunden" }, { status: 404 })
  }

  return NextResponse.json(order)
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const order = orders.find((o) => o.id === id)

  if (!order) {
    return NextResponse.json({ error: "Bestellung nicht gefunden" }, { status: 404 })
  }

  const updates = await request.json()
  const updated = { ...order, ...updates }

  return NextResponse.json(updated)
}
