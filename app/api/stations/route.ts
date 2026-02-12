import { NextResponse } from "next/server"
import { stations } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json(stations)
}
