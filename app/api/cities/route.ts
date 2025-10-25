import { DEMO_CITIES } from "@/lib/data"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    return NextResponse.json(DEMO_CITIES)
  } catch (error) {
    console.error("Error fetching cities:", error)
    return NextResponse.json({ error: "Failed to fetch cities" }, { status: 500 })
  }
}
