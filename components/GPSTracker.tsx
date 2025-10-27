"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react"
import { Play, Pause, RotateCcw, Save, AlertCircle, CheckCircle } from "lucide-react"
import type { Coordinate } from "@/lib/gps-utils"
import { calculateDistance, calculatePolygonArea, convertArea, formatCoordinate } from "@/lib/gps-utils"
import { saveMeasurement } from "@/lib/measurement-service"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"
import LeafletMap from "@/lib/leaflet-map"

interface GPSTrackerProps {
  onSave?: (data: { coordinates: Coordinate[]; area: number; unit: string }) => void
}

export default function GPSTracker({ onSave }: GPSTrackerProps) {
  const [isTracking, setIsTracking] = useState(false)
  const [coordinates, setCoordinates] = useState<Coordinate[]>([])
  const [currentLocation, setCurrentLocation] = useState<Coordinate | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [accuracy, setAccuracy] = useState<number | null>(null)
  const [distance, setDistance] = useState(0)
  const [area, setArea] = useState(0)
  const [unit, setUnit] = useState("acres")
  const [saving, setSaving] = useState(false)
  const [measurementName, setMeasurementName] = useState("")
  const watchIdRef = useRef<number | null>(null)
  const router = useRouter()
  const { t } = useLanguage()

  const convertedArea = useMemo(() => {
    if (area === 0) return 0
    const factor = unit === "acres" ? 4046.86 : unit === "hectares" ? 10000 : unit === "guntas" ? 1011.71 : 1
    return convertArea(area * factor)[unit as keyof ReturnType<typeof convertArea>] || 0
  }, [area, unit])

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser")
    }

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [])

  const handleStartTracking = useCallback(() => {
    setError(null)
    setIsTracking(true)
    setCoordinates([])
    setDistance(0)
    setArea(0)

    if (!navigator.geolocation) {
      setError("Geolocation is not available")
      setIsTracking(false)
      return
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        const newCoord: Coordinate = {
          lat: latitude,
          lng: longitude,
          accuracy: accuracy,
          timestamp: Date.now(),
        }

        setCurrentLocation(newCoord)
        setAccuracy(accuracy)

        setCoordinates((prev) => {
          const updated = [...prev, newCoord]

          if (prev.length > 0) {
            const dist = calculateDistance(prev[prev.length - 1], newCoord)
            setDistance((d) => d + dist)
          }

          if (updated.length >= 3) {
            const polygonArea = calculatePolygonArea(updated)
            const converted = convertArea(polygonArea)
            setArea(converted[unit as keyof typeof converted] || 0)
          }

          return updated
        })
      },
      (err) => {
        setError(`GPS Error: ${err.message}`)
        setIsTracking(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      },
    )
  }, [unit])

  const handleStopTracking = useCallback(() => {
    setIsTracking(false)
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current)
      watchIdRef.current = null
    }
  }, [])

  const handleReset = useCallback(() => {
    handleStopTracking()
    setCoordinates([])
    setCurrentLocation(null)
    setDistance(0)
    setArea(0)
    setError(null)
  }, [handleStopTracking])

  const handleSaveToFirebase = useCallback(async () => {
    if (!measurementName.trim()) {
      setError("Please enter a measurement name")
      return
    }

    if (coordinates.length < 3) {
      setError("Need at least 3 points to save a measurement")
      return
    }

    setSaving(true)
    setError(null)

    try {
      const polygonArea = calculatePolygonArea(coordinates)
      const converted = convertArea(polygonArea)
      const areaValue = converted[unit as keyof typeof converted] || 0

      const measurementId = await saveMeasurement({
        name: measurementName,
        area: areaValue,
        unit,
        coordinates,
        date: new Date().toLocaleDateString(),
        mode: "gps",
      })

      sessionStorage.setItem(
        "lastMeasurement",
        JSON.stringify({
          id: measurementId,
          name: measurementName,
          area: areaValue,
          unit,
          coordinates,
          date: new Date().toLocaleDateString(),
          mode: "gps",
        }),
      )

      router.push("/results")
    } catch (err) {
      setError("Failed to save measurement. Please try again.")
      console.error("[v0] Save error:", err)
    } finally {
      setSaving(false)
    }
  }, [measurementName, coordinates, unit, router])

  return (
    <div className="space-y-6">
      {error && (
        <div className="p-4 bg-error/10 border border-error rounded-lg flex items-start gap-3">
          <AlertCircle size={20} className="text-error flex-shrink-0 mt-0.5" />
          <p className="text-error text-sm">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-lg">
            <LeafletMap
              coordinates={coordinates}
              center={currentLocation ? [currentLocation.lat, currentLocation.lng] : [20.5937, 78.9629]}
              zoom={currentLocation ? 16 : 13}
              height="h-96"
            />

            <div className="p-6 border-t border-border max-h-64 overflow-y-auto">
              <h3 className="font-semibold text-foreground mb-4">
                {t("gps.pointsTracked")} ({coordinates.length})
                {coordinates.length >= 3 && <CheckCircle size={16} className="inline ml-2 text-success" />}
              </h3>
              {coordinates.length === 0 ? (
                <p className="text-muted text-sm">{t("common.loading")}</p>
              ) : (
                <div className="space-y-2">
                  {coordinates.map((coord, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-background rounded text-sm">
                      <span className="text-muted">Point {index + 1}</span>
                      <span className="text-foreground font-mono">{formatCoordinate(coord)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-xl border border-border p-6">
            <h3 className="font-semibold text-foreground mb-4">{t("gps.status")}</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted mb-1">{t("gps.trackingStatus")}</p>
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isTracking ? "bg-error animate-pulse" : "bg-muted"}`}></div>
                  <span className="font-medium text-foreground">
                    {isTracking ? t("gps.active") : t("gps.inactive")}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("gps.pointsTracked")}</p>
                <p className="text-2xl font-bold text-primary">{coordinates.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("gps.distanceCovered")}</p>
                <p className="text-lg font-bold text-primary">{(distance / 1000).toFixed(2)} km</p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("gps.calculatedArea")}</p>
                <p className="text-2xl font-bold text-primary">
                  {area.toFixed(2)} <span className="text-sm">{unit}</span>
                </p>
              </div>
              {accuracy && (
                <div>
                  <p className="text-sm text-muted mb-1">{t("gps.gpsAccuracy")}</p>
                  <p className="text-sm font-medium text-foreground">±{accuracy.toFixed(1)} meters</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-border p-6">
            <h4 className="font-semibold text-foreground mb-4">Measurement Unit</h4>
            <div className="space-y-2">
              {["acres", "hectares", "guntas", "sqMeters"].map((u) => (
                <label key={u} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="unit"
                    value={u}
                    checked={unit === u}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className="text-foreground capitalize">{t(`common.${u}`)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-surface rounded-xl border border-border p-6 space-y-3">
            <button
              onClick={handleStartTracking}
              disabled={isTracking}
              className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              <Play size={20} />
              {t("gps.startTracking")}
            </button>
            <button
              onClick={handleStopTracking}
              disabled={!isTracking}
              className="w-full py-3 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              <Pause size={20} />
              {t("gps.stopTracking")}
            </button>
            <button
              onClick={handleReset}
              className="w-full py-3 border-2 border-border text-foreground font-semibold rounded-lg hover:bg-background transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={20} />
              {t("gps.reset")}
            </button>

            {coordinates.length >= 3 && (
              <>
                <div>
                  <input
                    type="text"
                    value={measurementName}
                    onChange={(e) => setMeasurementName(e.target.value)}
                    placeholder={t("gps.enterName")}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                  />
                </div>
                <button
                  onClick={handleSaveToFirebase}
                  disabled={saving || !measurementName.trim()}
                  className="w-full py-3 bg-success text-white font-semibold rounded-lg hover:bg-success/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  {saving ? t("gps.savingDb") : t("gps.saveDb")}
                </button>
              </>
            )}
          </div>

          <div className="bg-primary/10 rounded-xl border border-primary/20 p-6">
            <h4 className="font-semibold text-foreground mb-3">{t("gps.tips")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>• Enable high accuracy location</li>
              <li>• Walk slowly around boundaries</li>
              <li>• Complete the loop to close</li>
              <li>• Minimum 3 points required</li>
              <li>• Better accuracy in open areas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
