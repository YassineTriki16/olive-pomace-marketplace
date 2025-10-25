"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { calculatePricing } from "@/lib/pricing"

interface City {
  id: number
  name: string
  latitude: number
  longitude: number
}

export function ListingForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState({
    seller_name: "",
    seller_phone: "",
    city: "",
    moisture_percent: "",
    quantity_tons: "",
    price_per_ton: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [cities, setCities] = useState<City[]>([])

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

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.seller_name.trim()) newErrors.seller_name = "Seller name is required"
    if (!formData.city) newErrors.city = "City is required"
    if (
      !formData.moisture_percent ||
      Number.parseFloat(formData.moisture_percent) < 0 ||
      Number.parseFloat(formData.moisture_percent) > 100
    ) {
      newErrors.moisture_percent = "Moisture must be between 0-100%"
    }
    if (!formData.quantity_tons || Number.parseFloat(formData.quantity_tons) <= 0) {
      newErrors.quantity_tons = "Quantity must be greater than 0"
    }
    if (!formData.price_per_ton || Number.parseFloat(formData.price_per_ton) <= 0) {
      newErrors.price_per_ton = "Price must be greater than 0"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setMessage(null)

    try {
      const selectedCity = cities?.find((c: City) => c.name === formData.city)

      const response = await fetch("/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seller_name: formData.seller_name,
          seller_phone: formData.seller_phone,
          city: formData.city,
          latitude: selectedCity?.latitude || 0,
          longitude: selectedCity?.longitude || 0,
          moisture_percent: Number.parseFloat(formData.moisture_percent),
          quantity_tons: Number.parseFloat(formData.quantity_tons),
          price_per_ton: Number.parseFloat(formData.price_per_ton),
        }),
      })

      if (response.ok) {
        setMessage({ type: "success", text: "Listing created successfully!" })
        setFormData({
          seller_name: "",
          seller_phone: "",
          city: "",
          moisture_percent: "",
          quantity_tons: "",
          price_per_ton: "",
        })
        onSuccess?.()
      } else {
        setMessage({ type: "error", text: "Failed to create listing" })
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred" })
    } finally {
      setLoading(false)
    }
  }

  const pricing =
    formData.moisture_percent && formData.quantity_tons && formData.price_per_ton
      ? calculatePricing({
          moisturePercent: Number.parseFloat(formData.moisture_percent),
          quantityTons: Number.parseFloat(formData.quantity_tons),
          basePricePerTon: Number.parseFloat(formData.price_per_ton),
        })
      : null

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-border/50 shadow-lg">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent flex items-center gap-3">
          <span className="text-3xl">➕</span>
          Create New Listing
        </CardTitle>
        <p className="text-muted-foreground mt-2">Fill in the details below to list your olive pomace on the marketplace</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Seller Name *</label>
              <Input
                value={formData.seller_name}
                onChange={(e) => setFormData({ ...formData, seller_name: e.target.value })}
                placeholder="Enter seller name"
                className={`border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200 ${errors.seller_name ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
              />
              {errors.seller_name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {errors.seller_name}
              </p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Phone Number</label>
              <Input
                value={formData.seller_phone}
                onChange={(e) => setFormData({ ...formData, seller_phone: e.target.value })}
                placeholder="+216 XX XXX XXXX"
                className="border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">City *</label>
              <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                <SelectTrigger className={`border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200 ${errors.city ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities?.map((city: City) => (
                    <SelectItem key={city.id} value={city.name}>
                      {city.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.city && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {errors.city}
              </p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Moisture % *</label>
              <Input
                type="number"
                value={formData.moisture_percent}
                onChange={(e) => setFormData({ ...formData, moisture_percent: e.target.value })}
                placeholder="0-100"
                min="0"
                max="100"
                step="0.1"
                className={`border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200 ${errors.moisture_percent ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
              />
              {errors.moisture_percent && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {errors.moisture_percent}
              </p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Quantity (tons) *</label>
              <Input
                type="number"
                value={formData.quantity_tons}
                onChange={(e) => setFormData({ ...formData, quantity_tons: e.target.value })}
                placeholder="0"
                min="0"
                step="0.1"
                className={`border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200 ${errors.quantity_tons ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
              />
              {errors.quantity_tons && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {errors.quantity_tons}
              </p>}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Base Price (DT/ton) *</label>
              <Input
                type="number"
                value={formData.price_per_ton}
                onChange={(e) => setFormData({ ...formData, price_per_ton: e.target.value })}
                placeholder="0"
                min="0"
                step="0.01"
                className={`border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-200 ${errors.price_per_ton ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
              />
              {errors.price_per_ton && <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {errors.price_per_ton}
              </p>}
            </div>
          </div>

          {pricing && (
            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  Pricing Breakdown
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Moisture Factor:</span>
                    <span className="font-semibold text-foreground">{pricing.moistureFactor.toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Quantity Discount:</span>
                    <span className="font-semibold text-foreground">{pricing.quantityDiscount.toFixed(1)}%</span>
                  </div>
                  <div className="border-t border-border/50 pt-4 mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground">Final Price/ton:</span>
                      <span className="font-bold text-xl text-primary">{pricing.finalPricePerTon.toFixed(2)} DT</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground font-medium">Total Value:</span>
                      <span className="font-bold text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {pricing.totalValue.toFixed(2)} DT
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {message && (
            <div
              className={`flex items-center gap-3 p-4 rounded-xl border ${
                message.type === "success" 
                  ? "bg-green-50 text-green-800 border-green-200" 
                  : "bg-red-50 text-red-800 border-red-200"
              }`}
            >
              <span className="text-2xl">{message.type === "success" ? "✅" : "⚠️"}</span>
              <span className="font-medium">{message.text}</span>
            </div>
          )}

          <Button 
            type="submit" 
            disabled={loading} 
            className="w-full py-4 text-lg font-semibold bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                Creating Listing...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span>🚀</span>
                Create Listing
              </span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
