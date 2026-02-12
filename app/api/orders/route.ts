import { NextRequest, NextResponse } from "next/server"
import { orders } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const status = searchParams.get("status")
  const userId = searchParams.get("userId")

  let filtered = [...orders]

  if (status) {
    filtered = filtered.filter((o) => o.status === status)
  }

  if (userId) {
    filtered = filtered.filter((o) => o.userId === userId)
  }

  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return NextResponse.json(filtered)
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const newOrder = {
    id: `ord-${Date.now()}`,
    orderNumber: `B-2026-${String(orders.length + 1).padStart(4, "0")}`,
    ...body,
    createdAt: new Date().toISOString(),
  }

  return NextResponse.json(newOrder, { status: 201 })
}
