import { DEMO_LISTINGS } from "@/lib/data"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const listing = DEMO_LISTINGS.find((l) => l.id === Number.parseInt(params.id))

    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 })
    }

    return NextResponse.json({ listing })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch listing" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json()

  const { seller_name, seller_phone, city, latitude, longitude, moisture_percent, quantity_tons, price_per_ton } = body

  try {
    const listing = DEMO_LISTINGS.find((l) => l.id === Number.parseInt(params.id))

    if (!listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 })
    }

    // Update the listing
    listing.seller_name = seller_name
    listing.seller_phone = seller_phone
    listing.city = city
    listing.latitude = latitude
    listing.longitude = longitude
    listing.moisture_percent = moisture_percent
    listing.quantity_tons = quantity_tons
    listing.price_per_ton = price_per_ton
    listing.updated_at = new Date().toISOString()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating listing:", error)
    return NextResponse.json({ error: "Failed to update listing" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const index = DEMO_LISTINGS.findIndex((l) => l.id === Number.parseInt(params.id))

    if (index === -1) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 })
    }

    // Mark as deleted
    DEMO_LISTINGS[index].status = "deleted"

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting listing:", error)
    return NextResponse.json({ error: "Failed to delete listing" }, { status: 500 })
  }
}
