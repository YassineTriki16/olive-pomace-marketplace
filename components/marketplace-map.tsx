"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import dynamic from "next/dynamic"

interface Listing {
  id: number
  seller_name: string
  city: string
  moisture_percent: number
  quantity_tons: number
  price_per_ton: number
  latitude: number
  longitude: number
}

const MapContent = dynamic(() => import("./map-content"), { ssr: false })

export function MarketplaceMap() {
  const [listings, setListings] = useState<Listing[]>([])

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch("/api/listings?limit=1000")
        const data = await res.json()
        setListings(data.listings || [])
      } catch (error) {
        console.error("Failed to fetch listings:", error)
      }
    }
    fetchListings()
  }, [])

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 shadow-lg">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent flex items-center gap-3">
          <span className="text-3xl">🗺️</span>
          Interactive Sellers Map
        </CardTitle>
        <p className="text-muted-foreground mt-2">Explore olive pomace sellers across Tunisia with real-time location data</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="h-96 rounded-xl overflow-hidden border border-border/30 shadow-lg">
            <MapContent listings={listings} />
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-3 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 to-green-600 shadow-sm" />
              <span className="text-sm font-medium text-green-800">Low Moisture (≤30%)</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 shadow-sm" />
              <span className="text-sm font-medium text-yellow-800">Medium (31-50%)</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-red-600 shadow-sm" />
              <span className="text-sm font-medium text-red-800">High (&gt;50%)</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
