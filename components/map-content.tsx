"use client"

import { useEffect, useRef, useState } from "react"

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

export default function MapContent({ listings }: { listings: Listing[] }) {
  const mapRef = useRef<any>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any>(null)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    // Load Leaflet CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
    document.head.appendChild(link)

    const clusterLink = document.createElement("link")
    clusterLink.rel = "stylesheet"
    clusterLink.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.1/MarkerCluster.min.css"
    document.head.appendChild(clusterLink)

    const clusterDefaultLink = document.createElement("link")
    clusterDefaultLink.rel = "stylesheet"
    clusterDefaultLink.href =
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.1/MarkerCluster.Default.min.css"
    document.head.appendChild(clusterDefaultLink)

    // Load Leaflet JS
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
    script.async = true
    script.onload = () => {
      // Load MarkerCluster JS
      const clusterScript = document.createElement("script")
      clusterScript.src =
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet.markercluster/1.5.1/leaflet.markercluster.min.js"
      clusterScript.async = true
      clusterScript.onload = () => {
        setTimeout(() => {
          initializeMap()
        }, 100)
      }
      document.body.appendChild(clusterScript)
    }
    document.body.appendChild(script)

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  const initializeMap = () => {
    const L = (window as any).L
    if (!L || !mapRef.current) {
      console.log("[v0] Leaflet not ready or map container not found")
      return
    }

    try {
      mapInstanceRef.current = L.map(mapRef.current).setView([35.5, 9.5], 6)

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapInstanceRef.current)

      // Initialize marker cluster group
      markersRef.current = new L.MarkerClusterGroup()
      mapInstanceRef.current.addLayer(markersRef.current)

      setMapReady(true)
      addMarkers()
    } catch (error) {
      console.log("[v0] Error initializing map:", error)
    }
  }

  const addMarkers = () => {
    const L = (window as any).L
    if (!markersRef.current || !listings.length || !mapInstanceRef.current) return

    markersRef.current.clearLayers()

    listings.forEach((listing: Listing) => {
      const moisture = listing.moisture_percent
      let color = "#22c55e" // green
      if (moisture > 50) {
        color = "#ef4444" // red
      } else if (moisture > 30) {
        color = "#eab308" // yellow
      }

      const icon = L.divIcon({
        html: `<div style="background-color: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 12px;">${moisture}%</div>`,
        iconSize: [30, 30],
        className: "custom-marker",
      })

      const marker = L.marker([listing.latitude, listing.longitude], { icon })
      marker.bindPopup(`
        <div style="font-size: 12px;">
          <strong>${listing.seller_name}</strong><br/>
          ${listing.city}<br/>
          Moisture: ${moisture}%<br/>
          Quantity: ${listing.quantity_tons}t<br/>
          Price: ${listing.price_per_ton} DT/t
        </div>
      `)

      markersRef.current?.addLayer(marker)
    })

    if (mapInstanceRef.current) {
      mapInstanceRef.current.invalidateSize()
    }
  }

  useEffect(() => {
    if (mapReady && (window as any).L && markersRef.current) {
      addMarkers()
    }
  }, [listings, mapReady])

  return (
    <div
      ref={mapRef}
      id="map"
      style={{
        height: "600px",
        borderRadius: "8px",
        width: "100%",
        backgroundColor: "#f5f5f5",
      }}
    />
  )
}
