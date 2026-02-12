import { NextRequest, NextResponse } from "next/server"
import { products } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const category = searchParams.get("category")
  const search = searchParams.get("search")

  let filtered = [...products].filter((p) => p.isActive)

  if (category) {
    filtered = filtered.filter((p) => p.categoryId === category)
  }

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )
  }

  return NextResponse.json(filtered)
}
