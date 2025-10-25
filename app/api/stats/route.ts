import { DEMO_LISTINGS } from "@/lib/data"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const listingsArray = DEMO_LISTINGS.filter((l) => l.status === "active")
    const totalListings = listingsArray.length
    const totalTons = listingsArray.reduce((sum, l) => sum + (l.quantity_tons || 0), 0)
    const avgMoisture =
      totalListings > 0 ? listingsArray.reduce((sum, l) => sum + (l.moisture_percent || 0), 0) / totalListings : 0
    const avgPrice =
      totalListings > 0 ? listingsArray.reduce((sum, l) => sum + (l.price_per_ton || 0), 0) / totalListings : 0

    // Get unique sellers
    const uniqueSellers = new Set(listingsArray.map(l => l.seller_name)).size

    // Get top cities
    const cityCounts = listingsArray.reduce((acc, l) => {
      const city = l.city || 'Unknown'
      acc[city] = (acc[city] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    const topCities = Object.entries(cityCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    // Calculate moisture distribution
    const moistureDistribution = {
      low: 0,
      medium: 0,
      high: 0
    }
    
    listingsArray.forEach(l => {
      const moisture = l.moisture_percent || 0
      if (moisture <= 30) moistureDistribution.low++
      else if (moisture <= 50) moistureDistribution.medium++
      else moistureDistribution.high++
    })

    // Convert to percentages
    const total = totalListings || 1
    moistureDistribution.low = Math.round((moistureDistribution.low / total) * 100)
    moistureDistribution.medium = Math.round((moistureDistribution.medium / total) * 100)
    moistureDistribution.high = Math.round((moistureDistribution.high / total) * 100)

    const stats = {
      totalListings,
      totalSellers: uniqueSellers,
      totalTons,
      averagePrice: Math.round(avgPrice * 100) / 100,
      topCities,
      moistureDistribution,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
