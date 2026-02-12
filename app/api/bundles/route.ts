import { NextResponse } from "next/server"
import { bundles } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json(bundles)
}
