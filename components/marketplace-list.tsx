"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { calculatePricing } from "@/lib/pricing"

interface Listing {
  id: number
  seller_name: string
  seller_phone: string
  city: string
  moisture_percent: number
  quantity_tons: number
  price_per_ton: number
  updated_at: string
}

interface City {
  id: number
  name: string
}

export function MarketplaceList() {
  const router = useRouter()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [selectedCity, setSelectedCity] = useState("all")
  const [moistureMin, setMoistureMin] = useState("")
  const [moistureMax, setMoistureMax] = useState("")

  const [cities, setCities] = useState<City[]>([])
  const [listings, setListings] = useState<Listing[]>([])
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await fetch("/api/cities")
        const data = await res.json()
        setCities(data)
      } catch (error) {
        console.error("Failed to fetch cities:", error)
      }
    }
    fetchCities()
  }, [])

  useEffect(() => {
    const fetchListings = async () => {
      setIsLoading(true)
      try {
        const queryParams = new URLSearchParams({
          page: page.toString(),
          limit: "10",
          ...(search && { search }),
          ...(selectedCity !== "all" && { city: selectedCity }),
          ...(moistureMin && { moistureMin }),
          ...(moistureMax && { moistureMax }),
        })

        const res = await fetch(`/api/listings?${queryParams}`)
        const data = await res.json()
        setListings(data.listings || [])
        setPagination(data.pagination || { page: 1, pages: 1, total: 0 })
      } catch (error) {
        console.error("Failed to fetch listings:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchListings()
  }, [page, search, selectedCity, moistureMin, moistureMax])

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative group">
              <svg className="absolute left-3 top-3 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <Input
                placeholder="Search seller or city..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
                className="pl-10 border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200"
              />
            </div>

            <Select
              value={selectedCity}
              onValueChange={(value) => {
                setSelectedCity(value)
                setPage(1)
              }}
            >
              <SelectTrigger className="border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities?.map((city: City) => (
                  <SelectItem key={city.id} value={city.name}>
                    {city.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="relative group">
              <Input
                type="number"
                placeholder="Min Moisture %"
                value={moistureMin}
                onChange={(e) => {
                  setMoistureMin(e.target.value)
                  setPage(1)
                }}
                min="0"
                max="100"
                className="border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200"
              />
            </div>

            <div className="relative group">
              <Input
                type="number"
                placeholder="Max Moisture %"
                value={moistureMax}
                onChange={(e) => {
                  setMoistureMax(e.target.value)
                  setPage(1)
                }}
                min="0"
                max="100"
                className="border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200"
              />
            </div>

            <Button
              variant="outline"
              onClick={() => {
                setSearch("")
                setSelectedCity("all")
                setMoistureMin("")
                setMoistureMax("")
                setPage(1)
              }}
              className="hover:bg-muted/50 hover:border-primary/30 transition-all duration-200"
            >
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Listings Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">
            Available Listings
          </h2>
          <div className="text-sm text-muted-foreground font-medium">
            {pagination.total} listings found
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-card border-border animate-pulse">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-8 bg-muted rounded w-1/3"></div>
                    <div className="h-3 bg-muted rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <Card className="bg-gradient-to-br from-muted/50 to-muted/30 border-border/50">
            <CardContent className="p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">No listings found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to see more results</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing: Listing) => {
              const pricing = calculatePricing({
                moisturePercent: listing.moisture_percent,
                quantityTons: listing.quantity_tons,
                basePricePerTon: listing.price_per_ton,
              })

              const getMoistureColor = (moisture: number) => {
                if (moisture <= 30) return "from-green-500 to-green-600"
                if (moisture <= 50) return "from-yellow-500 to-yellow-600"
                return "from-red-500 to-red-600"
              }

              const getMoistureLabel = (moisture: number) => {
                if (moisture <= 30) return "Low Moisture"
                if (moisture <= 50) return "Medium Moisture"
                return "High Moisture"
              }

              return (
                <Card key={listing.id} className="group bg-card border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                            {listing.seller_name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <span>📍</span>
                            <span>{listing.city}</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getMoistureColor(listing.moisture_percent)}`}>
                          {listing.moisture_percent}%
                        </div>
                      </div>

                      {/* Moisture Quality */}
                      <div className="space-y-2">
                        <div className="text-sm font-medium text-muted-foreground">
                          {getMoistureLabel(listing.moisture_percent)}
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full bg-gradient-to-r ${getMoistureColor(listing.moisture_percent)}`}
                            style={{ width: `${Math.min(listing.moisture_percent, 100)}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Quantity and Pricing */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <div className="text-2xl font-bold text-primary">{listing.quantity_tons}</div>
                          <div className="text-xs text-muted-foreground">Tons Available</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <div className="text-2xl font-bold text-accent">{pricing.finalPricePerTon.toFixed(2)}</div>
                          <div className="text-xs text-muted-foreground">DT per ton</div>
                        </div>
                      </div>

                      {/* Total Value */}
                      <div className="text-center p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                        <div className="text-sm text-muted-foreground mb-1">Total Value</div>
                        <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                          {pricing.totalValue.toFixed(2)} DT
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <div className="text-xs text-muted-foreground">
                          Updated {new Date(listing.updated_at).toLocaleDateString()}
                        </div>
                        <Button 
                          size="sm" 
                          className="!bg-[#889063] hover:!bg-[#7a8056] text-white"
                          onClick={() => router.push(`/chat/${listing.id}`)}
                        >
                          Contact Seller
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center mt-12 pt-8">
            <Card className="bg-gradient-to-r from-muted/50 to-muted/30 border-border/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground font-medium">
                    Page {pagination.page} of {pagination.pages}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className="hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                    >
                      ← Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(Math.min(pagination.pages, page + 1))}
                      disabled={page === pagination.pages}
                      className="hover:bg-primary/10 hover:border-primary/30 transition-all duration-200"
                    >
                      Next →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
