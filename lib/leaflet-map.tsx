"use client"

import { useEffect, useRef } from "react"
import type { Coordinate } from "./gps-utils"

interface LeafletMapProps {
  coordinates?: Coordinate[]
  center?: [number, number]
  zoom?: number
  onMapReady?: (map: any) => void
  height?: string
}

export default function LeafletMap({
  coordinates = [],
  center = [20.5937, 78.9629],
  zoom = 13,
  onMapReady,
  height = "h-96",
}: LeafletMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const layersRef = useRef<any[]>([])

  useEffect(() => {
    if (!mapContainer.current) return

    const initMap = () => {
      if (mapRef.current) return

      const L = (window as any).L
      if (!L) return

      try {
        const map = L.map(mapContainer.current).setView(center, zoom)

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map)

        mapRef.current = map

        // Add markers and layers
        if (coordinates.length > 0) {
          // Clear previous markers and layers
          markersRef.current.forEach((marker) => marker.remove())
          layersRef.current.forEach((layer) => layer.remove())
          markersRef.current = []
          layersRef.current = []

          coordinates.forEach((coord, index) => {
            const marker = L.circleMarker([coord.lat, coord.lng], {
              radius: 6,
              fillColor: index === coordinates.length - 1 ? "#FF9800" : "#4CAF50",
              color: "#fff",
              weight: 2,
              opacity: 1,
              fillOpacity: 0.8,
            })
              .addTo(map)
              .bindPopup(`Point ${index + 1}`)

            markersRef.current.push(marker)
          })

          if (coordinates.length >= 3) {
            const latlngs = coordinates.map((c) => [c.lat, c.lng])
            const polyline = L.polyline(latlngs, { color: "#4CAF50", weight: 2, opacity: 0.7 }).addTo(map)
            const polygon = L.polygon(latlngs, { color: "#4CAF50", weight: 2, opacity: 0.3, fillOpacity: 0.1 }).addTo(
              map,
            )

            layersRef.current.push(polyline, polygon)

            try {
              const group = new L.featureGroup(coordinates.map((c) => L.marker([c.lat, c.lng])))
              map.fitBounds(group.getBounds().pad(0.1))
            } catch (e) {
              console.warn("[v0] Could not fit bounds:", e)
            }
          }
        }

        if (onMapReady) {
          onMapReady(map)
        }
      } catch (error) {
        console.error("[v0] Map initialization error:", error)
      }
    }

    if ((window as any).L) {
      initMap()
    } else {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
      document.head.appendChild(link)

      const script = document.createElement("script")
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
      script.onload = initMap
      script.onerror = () => console.error("[v0] Failed to load Leaflet")
      document.body.appendChild(script)
    }

    return () => {
      if (mapRef.current) {
        try {
          markersRef.current.forEach((marker) => marker.remove())
          layersRef.current.forEach((layer) => layer.remove())
          mapRef.current.remove()
          mapRef.current = null
        } catch (e) {
          console.warn("[v0] Error cleaning up map:", e)
        }
      }
    }
  }, [coordinates, center, zoom, onMapReady])

  return <div ref={mapContainer} className={`${height} w-full rounded-lg border border-border`} />
}
