"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { RotateCcw, Save, Trash2, AlertCircle, CheckCircle } from "lucide-react"
import type { Coordinate } from "@/lib/gps-utils"
import { calculatePolygonArea, convertArea } from "@/lib/gps-utils"
import { saveMeasurement } from "@/lib/measurement-service"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"
import LeafletMap from "@/lib/leaflet-map"

interface MapDrawerProps {
  onSave?: (data: { coordinates: Coordinate[]; area: number; unit: string }) => void
}

export default function MapDrawer({ onSave }: MapDrawerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [points, setPoints] = useState<Coordinate[]>([])
  const [area, setArea] = useState(0)
  const [unit, setUnit] = useState("acres")
  const [isDrawing, setIsDrawing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [measurementName, setMeasurementName] = useState("")
  const router = useRouter()
  const { t } = useLanguage()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    ctx.fillStyle = "#FAFAF8"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.strokeStyle = "#E0E0E0"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    if (points.length > 0) {
      ctx.strokeStyle = "#4CAF50"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(points[0].lng, points[0].lat)
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].lng, points[i].lat)
      }
      if (points.length >= 3) {
        ctx.lineTo(points[0].lng, points[0].lat)
      }
      ctx.stroke()

      points.forEach((point, index) => {
        ctx.fillStyle = index === points.length - 1 ? "#FF9800" : "#4CAF50"
        ctx.beginPath()
        ctx.arc(point.lng, point.lat, 6, 0, 2 * Math.PI)
        ctx.fill()

        ctx.fillStyle = "#FFFFFF"
        ctx.font = "bold 12px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText((index + 1).toString(), point.lng, point.lat)
      })
    }
  }, [points])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newPoint: Coordinate = {
      lat: y,
      lng: x,
      accuracy: 0,
      timestamp: Date.now(),
    }

    const updated = [...points, newPoint]
    setPoints(updated)

    if (updated.length >= 3) {
      const polygonArea = calculatePolygonArea(updated)
      const converted = convertArea(polygonArea)
      setArea(converted[unit as keyof typeof converted] || 0)
    }

    setError(null)
  }

  const handleRemovePoint = (index: number) => {
    const updated = points.filter((_, i) => i !== index)
    setPoints(updated)

    if (updated.length >= 3) {
      const polygonArea = calculatePolygonArea(updated)
      const converted = convertArea(polygonArea)
      setArea(converted[unit as keyof typeof converted] || 0)
    } else {
      setArea(0)
    }
  }

  const handleClear = () => {
    setPoints([])
    setArea(0)
    setError(null)
  }

  const handleSaveToFirebase = async () => {
    if (!measurementName.trim()) {
      setError("Please enter a measurement name")
      return
    }

    if (points.length < 3) {
      setError("Need at least 3 points to save a measurement")
      return
    }

    setSaving(true)
    setError(null)

    try {
      const polygonArea = calculatePolygonArea(points)
      const converted = convertArea(polygonArea)
      const areaValue = converted[unit as keyof typeof converted] || 0

      const measurementId = await saveMeasurement({
        name: measurementName,
        area: areaValue,
        unit,
        coordinates: points,
        date: new Date().toLocaleDateString(),
        mode: "map",
      })

      sessionStorage.setItem(
        "lastMeasurement",
        JSON.stringify({
          id: measurementId,
          name: measurementName,
          area: areaValue,
          unit,
          coordinates: points,
          date: new Date().toLocaleDateString(),
          mode: "map",
        }),
      )

      router.push("/results")
    } catch (err) {
      setError("Failed to save measurement. Please try again.")
      console.error("[v0] Save error:", err)
    } finally {
      setSaving(false)
    }
  }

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
            <div className="grid grid-cols-2 gap-4 p-4 bg-background">
              <div>
                <p className="text-xs text-muted mb-2 font-semibold">Canvas Drawing</p>
                <canvas
                  ref={canvasRef}
                  onClick={handleCanvasClick}
                  className="w-full h-80 cursor-crosshair bg-background border border-border rounded"
                />
              </div>
              <div>
                <p className="text-xs text-muted mb-2 font-semibold">Map Preview</p>
                <LeafletMap coordinates={points} zoom={15} height="h-80" />
              </div>
            </div>

            <div className="p-6 border-t border-border max-h-64 overflow-y-auto">
              <h3 className="font-semibold text-foreground mb-4">
                {t("map.boundaryPoints")} ({points.length})
                {points.length >= 3 && <CheckCircle size={16} className="inline ml-2 text-success" />}
              </h3>
              {points.length === 0 ? (
                <p className="text-muted text-sm">Click on the map to add points</p>
              ) : (
                <div className="space-y-2">
                  {points.map((point, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-background rounded text-sm">
                      <span className="text-muted">Point {index + 1}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-foreground font-mono">
                          {point.lng.toFixed(0)}, {point.lat.toFixed(0)}
                        </span>
                        <button
                          onClick={() => handleRemovePoint(index)}
                          className="p-1 hover:bg-error/10 rounded transition-colors text-error"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface rounded-xl border border-border p-6">
            <h3 className="font-semibold text-foreground mb-4">Measurement</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted mb-1">{t("map.boundaryPoints")}</p>
                <p className="text-2xl font-bold text-secondary">{points.length}</p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">{t("gps.calculatedArea")}</p>
                <p className="text-2xl font-bold text-secondary">
                  {area.toFixed(2)} <span className="text-sm">{unit}</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-1">Status</p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    points.length >= 3 ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}
                >
                  {points.length < 3 ? t("map.incomplete") : t("map.ready")}
                </span>
              </div>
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
              onClick={handleClear}
              className="w-full py-3 border-2 border-border text-foreground font-semibold rounded-lg hover:bg-background transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={20} />
              {t("map.clearAll")}
            </button>

            {points.length >= 3 && (
              <>
                <div>
                  <input
                    type="text"
                    value={measurementName}
                    onChange={(e) => setMeasurementName(e.target.value)}
                    placeholder={t("map.enterName")}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                  />
                </div>
                <button
                  onClick={handleSaveToFirebase}
                  disabled={saving || !measurementName.trim()}
                  className="w-full py-3 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  {saving ? t("map.savingDb") : t("map.saveDb")}
                </button>
              </>
            )}
          </div>

          <div className="bg-secondary/10 rounded-xl border border-secondary/20 p-6">
            <h4 className="font-semibold text-foreground mb-3">{t("map.instructions")}</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>• Click on the map to add boundary points</li>
              <li>• Minimum 3 points required</li>
              <li>• Points form a closed polygon</li>
              <li>• Remove points using the trash icon</li>
              <li>• Area updates automatically</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
