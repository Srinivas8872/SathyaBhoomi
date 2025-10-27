"use client"

import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import MobileBottomNav from "@/components/MobileBottomNav"
import GPSTracker from "@/components/GPSTracker"
import { useState } from "react"
import { MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function GPSModePage() {
  return (
    <ProtectedRoute>
      <GPSModeContent />
    </ProtectedRoute>
  )
}

function GPSModeContent() {
  const [saveSuccess, setSaveSuccess] = useState(false)
  const { t } = useLanguage()

  const handleSaveMeasurement = async (data: { coordinates: any[]; area: number; unit: string }) => {
    try {
      // Save to Firebase will be implemented in next task
      console.log("Saving measurement:", data)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error("Error saving measurement:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2 sm:gap-3">
            <MapPin className="text-primary flex-shrink-0" size={28} />
            {t("gps.title")}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted">{t("gps.subtitle")}</p>
        </div>

        {saveSuccess && (
          <div className="mb-6 p-3 sm:p-4 bg-success/10 border border-success rounded-lg text-success text-xs sm:text-sm font-medium animate-fade-in">
            {t("common.success")} - Measurement saved successfully!
          </div>
        )}

        <GPSTracker onSave={handleSaveMeasurement} />
      </main>

      <MobileBottomNav />
    </div>
  )
}
