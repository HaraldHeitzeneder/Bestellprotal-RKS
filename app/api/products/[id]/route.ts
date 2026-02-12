import { NextResponse } from "next/server"
import { products } from "@/lib/mock-data"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    return NextResponse.json({ error: "Produkt nicht gefunden" }, { status: 404 })
  }

  return NextResponse.json(product)
}
