import { NextResponse } from "next/server"
import { bundles } from "@/lib/mock-data"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const bundle = bundles.find((b) => b.id === id)

  if (!bundle) {
    return NextResponse.json({ error: "Paket nicht gefunden" }, { status: 404 })
  }

  return NextResponse.json(bundle)
}
