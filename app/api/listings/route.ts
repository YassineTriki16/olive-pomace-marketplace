import { DEMO_LISTINGS } from "@/lib/data"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "10")
  const city = searchParams.get("city")
  const moistureMin = searchParams.get("moistureMin")
  const moistureMax = searchParams.get("moistureMax")
  const search = searchParams.get("search")

  try {
    let filtered = [...DEMO_LISTINGS]

    if (city) {
      filtered = filtered.filter((l) => l.city.toLowerCase() === city.toLowerCase())
    }

    if (moistureMin) {
      filtered = filtered.filter((l) => l.moisture_percent >= Number.parseFloat(moistureMin))
    }

    if (moistureMax) {
      filtered = filtered.filter((l) => l.moisture_percent <= Number.parseFloat(moistureMax))
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (l) => l.seller_name.toLowerCase().includes(searchLower) || l.city.toLowerCase().includes(searchLower),
      )
    }

    // Sort by created_at descending
    filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    // Paginate
    const start = (page - 1) * limit
    const end = start + limit
    const paginatedListings = filtered.slice(start, end)

    return NextResponse.json({
      listings: paginatedListings,
      pagination: {
        page,
        limit,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching listings:", error)
    return NextResponse.json({ error: "Failed to fetch listings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json()

  const { seller_name, seller_phone, city, latitude, longitude, moisture_percent, quantity_tons, price_per_ton } = body

  try {
    const newListing = {
      id: Math.max(...DEMO_LISTINGS.map((l) => l.id), 0) + 1,
      seller_name,
      seller_phone,
      city,
      latitude,
      longitude,
      moisture_percent,
      quantity_tons,
      price_per_ton,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      status: "active",
    }
    DEMO_LISTINGS.push(newListing)
    return NextResponse.json({ id: newListing.id, success: true }, { status: 201 })
  } catch (error) {
    console.error("Error creating listing:", error)
    return NextResponse.json({ error: "Failed to create listing" }, { status: 500 })
  }
}
