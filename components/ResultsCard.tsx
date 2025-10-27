"use client"

import { useState } from "react"
import { Download, Copy, Share2, AlertCircle } from "lucide-react"
import { convertArea } from "@/lib/gps-utils"
import { generatePDF, generatePNG, generateJPEG, downloadCSV, copyToClipboard } from "@/lib/export-utils"

interface ResultsCardProps {
  name: string
  area: number
  unit: string
  coordinates: Array<{ lat: number; lng: number; accuracy?: number; timestamp?: number }>
  date: string
  mode: "gps" | "map"
  onClose?: () => void
}

export default function ResultsCard({ name, area, unit, coordinates, date, mode, onClose }: ResultsCardProps) {
  const [exporting, setExporting] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const converted = convertArea(
    area * (unit === "acres" ? 4046.86 : unit === "hectares" ? 10000 : unit === "guntas" ? 1011.71 : 1),
  )

  const handleExportPDF = async () => {
    setExporting(true)
    setError(null)
    try {
      await generatePDF({ name, area, unit, coordinates, date, mode }, "results-content")
    } catch (err) {
      setError("Failed to export PDF")
      console.error("[v0] PDF export error:", err)
    } finally {
      setExporting(false)
    }
  }

  const handleExportPNG = async () => {
    setExporting(true)
    setError(null)
    try {
      await generatePNG("results-content", `${name}-${date}`)
    } catch (err) {
      setError("Failed to export PNG")
      console.error("[v0] PNG export error:", err)
    } finally {
      setExporting(false)
    }
  }

  const handleExportJPEG = async () => {
    setExporting(true)
    setError(null)
    try {
      await generateJPEG("results-content", `${name}-${date}`)
    } catch (err) {
      setError("Failed to export JPEG")
      console.error("[v0] JPEG export error:", err)
    } finally {
      setExporting(false)
    }
  }

  const handleExportCSV = () => {
    setError(null)
    try {
      downloadCSV({ name, area, unit, coordinates, date, mode })
    } catch (err) {
      setError("Failed to export CSV")
      console.error("[v0] CSV export error:", err)
    }
  }

  const handleCopyResults = async () => {
    const text = `${name}\nArea: ${area.toFixed(2)} ${unit}\nDate: ${date}\nMode: ${mode === "gps" ? "GPS Walk" : "Map Draw"}`
    const success = await copyToClipboard(text)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="bg-surface rounded-lg sm:rounded-xl border border-border shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-primary to-secondary p-4 sm:p-6 text-white">
        <h2 className="text-lg sm:text-2xl font-bold mb-1 sm:mb-2 break-words line-clamp-2">{name}</h2>
        <p className="text-white/80 text-xs sm:text-base">{date}</p>
      </div>

      <div id="results-content" className="p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:space-y-8">
        {error && (
          <div className="p-3 sm:p-4 bg-error/10 border border-error rounded-lg flex items-start gap-2 sm:gap-3">
            <AlertCircle size={18} className="text-error flex-shrink-0 mt-0.5" />
            <p className="text-error text-xs sm:text-sm">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 sm:p-6 border border-primary/20">
            <p className="text-xs sm:text-sm text-muted mb-2">Measured Area</p>
            <p className="text-3xl sm:text-4xl font-bold text-primary mb-2 sm:mb-4">{area.toFixed(2)}</p>
            <p className="text-base sm:text-lg text-foreground font-semibold">{unit}</p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="bg-background rounded-lg p-3 sm:p-4 border border-border">
              <p className="text-xs sm:text-sm text-muted mb-1">Measurement Mode</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground capitalize">
                {mode === "gps" ? "GPS Walk Mode" : "Map Draw Mode"}
              </p>
            </div>
            <div className="bg-background rounded-lg p-3 sm:p-4 border border-border">
              <p className="text-xs sm:text-sm text-muted mb-1">Total Points</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground">{coordinates.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 sm:p-6 border border-border">
          <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Area in Different Units</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            <div className="p-3 bg-surface rounded border border-border">
              <p className="text-xs sm:text-sm text-muted">Acres</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground">{converted.acres.toFixed(4)}</p>
            </div>
            <div className="p-3 bg-surface rounded border border-border">
              <p className="text-xs sm:text-sm text-muted">Hectares</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground">{converted.hectares.toFixed(4)}</p>
            </div>
            <div className="p-3 bg-surface rounded border border-border">
              <p className="text-xs sm:text-sm text-muted">Guntas</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground">{converted.guntas.toFixed(4)}</p>
            </div>
            <div className="p-3 bg-surface rounded border border-border">
              <p className="text-xs sm:text-sm text-muted">Sq. Meters</p>
              <p className="text-sm sm:text-lg font-semibold text-foreground">{converted.sqMeters.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 sm:p-6 border border-border">
          <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Boundary Coordinates</h3>
          <div className="max-h-48 overflow-y-auto space-y-2">
            {coordinates.map((coord, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-surface rounded text-xs sm:text-sm">
                <span className="text-muted">Point {index + 1}</span>
                <span className="text-foreground font-mono text-xs sm:text-sm">
                  {coord.lat.toFixed(6)}, {coord.lng.toFixed(6)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border p-4 sm:p-6 bg-background">
        <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Export Options</h3>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-3 sm:mb-4">
          <button
            onClick={handleExportPDF}
            disabled={exporting}
            className="py-2 px-2 sm:px-4 bg-primary text-white font-medium text-xs sm:text-sm rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-1 sm:gap-2"
          >
            <Download size={16} />
            <span className="hidden sm:inline">PDF</span>
          </button>
          <button
            onClick={handleExportPNG}
            disabled={exporting}
            className="py-2 px-2 sm:px-4 bg-primary text-white font-medium text-xs sm:text-sm rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-1 sm:gap-2"
          >
            <Download size={16} />
            <span className="hidden sm:inline">PNG</span>
          </button>
          <button
            onClick={handleExportJPEG}
            disabled={exporting}
            className="py-2 px-2 sm:px-4 bg-primary text-white font-medium text-xs sm:text-sm rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-1 sm:gap-2"
          >
            <Download size={16} />
            <span className="hidden sm:inline">JPEG</span>
          </button>
          <button
            onClick={handleExportCSV}
            disabled={exporting}
            className="py-2 px-2 sm:px-4 bg-secondary text-white font-medium text-xs sm:text-sm rounded-lg hover:bg-secondary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-1 sm:gap-2"
          >
            <Download size={16} />
            <span className="hidden sm:inline">CSV</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <button
            onClick={handleCopyResults}
            className="py-2 px-3 sm:px-4 border-2 border-primary text-primary font-medium text-xs sm:text-sm rounded-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-1 sm:gap-2"
          >
            <Copy size={16} />
            <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
          </button>
          <button className="py-2 px-3 sm:px-4 border-2 border-secondary text-secondary font-medium text-xs sm:text-sm rounded-lg hover:bg-secondary/5 transition-all flex items-center justify-center gap-1 sm:gap-2">
            <Share2 size={16} />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      {onClose && (
        <div className="border-t border-border p-3 sm:p-4 bg-background">
          <button
            onClick={onClose}
            className="w-full py-2 text-foreground font-medium text-sm hover:bg-background rounded-lg transition-all"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
