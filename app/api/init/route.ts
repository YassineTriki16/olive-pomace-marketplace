import { NextResponse } from "next/server"

export async function POST() {
  try {
    // Database is already initialized with hardcoded data in lib/data.ts
    return NextResponse.json({ success: true, message: "Database already initialized with demo data" })
  } catch (error) {
    console.error("[v0] Init error:", error)
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 })
  }
}
