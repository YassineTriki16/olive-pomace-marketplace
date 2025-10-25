"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Stats {
  totalListings: number
  totalSellers: number
  totalTons: number
  averagePrice: number
  topCities: Array<{ name: string; count: number }>
  moistureDistribution: {
    low: number
    medium: number
    high: number
  }
}

export function StatsDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/stats")
        const data = await res.json()
        setStats(data)
      } catch (error) {
        console.error("Failed to fetch stats:", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-card border-border animate-pulse">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-8 bg-muted rounded w-1/2"></div>
                <div className="h-3 bg-muted rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!stats) {
    return (
      <Card className="bg-gradient-to-br from-muted/50 to-muted/30 border-border/50">
        <CardContent className="p-8 text-center">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">Statistics Unavailable</h3>
          <p className="text-muted-foreground">Unable to load marketplace statistics at this time</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Listings</p>
                <p className="text-3xl font-bold text-primary">{stats.totalListings || 0}</p>
              </div>
              <div className="text-3xl opacity-60">📋</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Sellers</p>
                <p className="text-3xl font-bold text-accent">{stats.totalSellers || 0}</p>
              </div>
              <div className="text-3xl opacity-60">👥</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Tons</p>
                <p className="text-3xl font-bold text-secondary">{stats.totalTons?.toLocaleString() || '0'}</p>
              </div>
              <div className="text-3xl opacity-60">⚖️</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Price/Ton</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {(stats.averagePrice || 0).toFixed(2)} DT
                </p>
              </div>
              <div className="text-3xl opacity-60">💰</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Cities */}
        <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <span className="text-xl">🏙️</span>
              Top Cities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(stats.topCities || []).map((city, index) => (
                <div key={city.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </Badge>
                    <span className="font-medium">{city.name}</span>
                  </div>
                  <Badge variant="secondary" className="px-3 py-1">
                    {city.count} listings
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Moisture Distribution */}
        <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <span className="text-xl">💧</span>
              Moisture Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 to-green-600"></div>
                  <span className="font-medium">Low Moisture (≤30%)</span>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  {(stats.moistureDistribution?.low || 0)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600"></div>
                  <span className="font-medium">Medium (31-50%)</span>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                  {(stats.moistureDistribution?.medium || 0)}%
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-red-500 to-red-600"></div>
                  <span className="font-medium">High (&gt;50%)</span>
                </div>
                <Badge className="bg-red-100 text-red-800 border-red-200">
                  {(stats.moistureDistribution?.high || 0)}%
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
