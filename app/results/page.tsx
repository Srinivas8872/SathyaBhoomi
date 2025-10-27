"use client"

import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import ResultsCard from "@/components/ResultsCard"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { CheckCircle } from "lucide-react"

export default function ResultsPage() {
  return (
    <ProtectedRoute>
      <ResultsPageContent />
    </ProtectedRoute>
  )
}

function ResultsPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [measurementData, setMeasurementData] = useState<any>(null)

  useEffect(() => {
    // Get measurement data from URL params or session storage
    const data = sessionStorage.getItem("lastMeasurement")
    if (data) {
      setMeasurementData(JSON.parse(data))
    }
  }, [])

  const handleClose = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
              <CheckCircle size={24} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Measurement Complete!</h1>
          </div>
          <p className="text-lg text-muted">Your land measurement has been calculated successfully</p>
        </div>

        {measurementData ? (
          <ResultsCard
            name={measurementData.name || "Measurement"}
            area={measurementData.area || 0}
            unit={measurementData.unit || "acres"}
            coordinates={measurementData.coordinates || []}
            date={new Date().toLocaleDateString()}
            mode={measurementData.mode || "gps"}
            onClose={handleClose}
          />
        ) : (
          <div className="bg-surface rounded-xl border border-border p-12 text-center">
            <p className="text-muted mb-4">No measurement data found</p>
            <button
              onClick={handleClose}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all"
            >
              Go to Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
