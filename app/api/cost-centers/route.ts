import { NextResponse } from "next/server"
import { costCenters } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json(costCenters)
}
