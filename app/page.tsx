"use client"

import { useState } from "react"
import { MarketplaceList } from "@/components/marketplace-list"
import { MarketplaceMap } from "@/components/marketplace-map"
import { ListingForm } from "@/components/listing-form"
import { StatsDashboard } from "@/components/stats-dashboard"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0)
  const [activeTab, setActiveTab] = useState("marketplace")
  const [selectedHeaderButton, setSelectedHeaderButton] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-gradient-warm">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-olive opacity-5"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23d4af37%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>
        
        <header className="relative border-b border-border/30 bg-background/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="/Design sans titre.png" 
                  alt="OliveSense Logo" 
                  className="w-16 h-16"
                />
                <h1 className="text-5xl font-bold text-gradient-olive">
                  OliveSense
                </h1>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <Button
                  onClick={() => {
                    setSelectedHeaderButton("sustainable");
                    // Navigate to home page (marketplace tab)
                    setActiveTab("marketplace");
                    // Scroll to the top of the page
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-6 py-3 text-sm font-semibold rounded-xl shadow-lg border-2 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
                    selectedHeaderButton === "sustainable"
                      ? "!bg-[#889063] text-white"
                      : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                  }`}
                >
                  Sustainable Trading
                </Button>
                <Button
                  onClick={() => {
                    setSelectedHeaderButton("tunisia");
                    // Navigate to map or show location information
                    setActiveTab("map");
                    // Scroll to the map section
                    setTimeout(() => {
                      const element = document.querySelector('[data-tab="map"]');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 100);
                  }}
                  className={`px-6 py-3 text-sm font-semibold rounded-xl hover:scale-105 transition-all duration-300 ${
                    selectedHeaderButton === "tunisia"
                      ? "!bg-[#889063] text-white shadow-lg hover:shadow-xl"
                      : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-md"
                  }`}
                >
                  Tunisia Wide
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 py-16">
          <div className="text-center space-y-8">
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-4xl md:text-6xl font-bold text-gradient-olive">
                Connect. Trade. Grow.
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Smart olive pomace trading platform. Connect with verified sellers, 
                discover quality products, and grow your business with intelligent insights and real-time data.
              </p>
            </div>
            

          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="w-full">
          {/* Navigation Buttons */}
          <div className="flex flex-wrap gap-6 mb-16 justify-center">
            <Button
              onClick={() => setActiveTab("marketplace")}
              className={`px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105 rounded-2xl min-w-[220px] ${
                activeTab === "marketplace"
                  ? "!bg-[#889063] text-white shadow-2xl"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg"
              }`}
            >
              Marketplace
            </Button>
            
            <Button
              onClick={() => setActiveTab("stats")}
              className={`px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105 rounded-2xl min-w-[220px] ${
                activeTab === "stats"
                  ? "!bg-[#889063] text-white shadow-2xl"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg"
              }`}
            >
              Analytics
            </Button>
            
            <Button
              onClick={() => setActiveTab("map")}
              className={`px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105 rounded-2xl min-w-[220px] ${
                activeTab === "map"
                  ? "!bg-[#889063] text-white shadow-2xl"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg"
              }`}
            >
              Interactive Map
            </Button>
            
            <Button
              onClick={() => setActiveTab("create")}
              className={`px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105 rounded-2xl min-w-[220px] ${
                activeTab === "create"
                  ? "!bg-[#889063] text-white shadow-2xl"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 hover:shadow-lg"
              }`}
            >
              Create Listing
            </Button>
          </div>

          {/* Content Area */}
          <div className="space-y-6" data-tab={activeTab}>
            {activeTab === "marketplace" && <MarketplaceList key={refreshKey} />}
            {activeTab === "stats" && <StatsDashboard />}
            {activeTab === "map" && <MarketplaceMap />}
            {activeTab === "create" && <ListingForm onSuccess={() => setRefreshKey((k) => k + 1)} />}
          </div>
        </div>
      </div>
    </main>
  )
}
