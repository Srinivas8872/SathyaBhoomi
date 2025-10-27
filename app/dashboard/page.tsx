"use client"

import { useAuth } from "@/lib/auth-context"
import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import MobileBottomNav from "@/components/MobileBottomNav"
import { useState, useEffect } from "react"
import { db } from "@/lib/firebase"
import { doc, getDoc } from "firebase/firestore"
import { Plus, MapPin, Map, Download, Trash2, Eye, Zap, TrendingUp } from "lucide-react"
import Link from "next/link"
import { getUserMeasurements, deleteMeasurement } from "@/lib/measurement-service"
import { useLanguage } from "@/lib/language-context"

interface Measurement {
  id: string
  name: string
  area: number
  unit: string
  date: string
  mode: "gps" | "map"
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [measurements, setMeasurements] = useState<Measurement[]>([])
  const [loading, setLoading] = useState(true)
  const [userName, setUserName] = useState("")
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid))
        if (userDoc.exists()) {
          setUserName(userDoc.data().name)
        }

        const userMeasurements = await getUserMeasurements()
        setMeasurements(
          userMeasurements.map((m: any) => ({
            id: m.id || "",
            name: m.name,
            area: m.area,
            unit: m.unit,
            date: m.date,
            mode: m.mode,
          })),
        )
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [user])

  const handleDeleteMeasurement = async (id: string) => {
    if (!confirm(t("dashboard.deleteConfirm"))) return

    setDeleting(id)
    try {
      await deleteMeasurement(id)
      setMeasurements(measurements.filter((m) => m.id !== id))
    } catch (error) {
      console.error("Error deleting measurement:", error)
      alert(t("dashboard.deleteFailed"))
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {t("dashboard.welcome")}, {userName || "Farmer"}!
          </h1>
          <p className="text-lg text-muted">{t("dashboard.trackAndManage")}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Link
            href="/gps-mode"
            className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{t("dashboard.gpsWalkMode")}</h3>
                <p className="text-white/80">{t("dashboard.walkAround")}</p>
              </div>
              <MapPin size={32} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg text-sm font-medium group-hover:bg-white/30 transition-all">
              {t("dashboard.startMeasuring")} <Zap size={16} />
            </div>
          </Link>

          <Link
            href="/map-mode"
            className="bg-gradient-to-br from-secondary to-secondary-dark rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{t("dashboard.mapDrawMode")}</h3>
                <p className="text-white/80">{t("dashboard.manuallyDraw")}</p>
              </div>
              <Map size={32} className="group-hover:scale-110 transition-transform" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-lg text-sm font-medium group-hover:bg-white/30 transition-all">
              {t("dashboard.startDrawing")} <Zap size={16} />
            </div>
          </Link>
        </div>

        {/* Measurements Section */}
        <div className="bg-surface rounded-xl border border-border p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">{t("dashboard.yourMeasurements")}</h2>
            <div className="flex gap-2">
              <Link
                href="/gps-mode"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all"
              >
                <Plus size={20} />
                {t("dashboard.newMeasurement")}
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-muted">{t("dashboard.loading")}</p>
            </div>
          ) : measurements.length === 0 ? (
            <div className="text-center py-12">
              <MapPin size={48} className="mx-auto text-muted mb-4 opacity-50" />
              <p className="text-lg text-muted mb-4">{t("dashboard.noMeasurements")}</p>
              <p className="text-muted mb-6">{t("dashboard.startByCreating")}</p>
              <Link
                href="/gps-mode"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all"
              >
                <Plus size={20} />
                {t("dashboard.createFirstMeasurement")}
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 px-4 font-semibold text-foreground">{t("dashboard.name")}</th>
                    <th className="text-left py-4 px-4 font-semibold text-foreground">{t("dashboard.area")}</th>
                    <th className="text-left py-4 px-4 font-semibold text-foreground">{t("dashboard.mode")}</th>
                    <th className="text-left py-4 px-4 font-semibold text-foreground">{t("dashboard.date")}</th>
                    <th className="text-right py-4 px-4 font-semibold text-foreground">{t("dashboard.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {measurements.map((measurement) => (
                    <tr key={measurement.id} className="border-b border-border hover:bg-background transition-colors">
                      <td className="py-4 px-4 text-foreground font-medium">{measurement.name}</td>
                      <td className="py-4 px-4 text-foreground">
                        {measurement.area.toFixed(2)} {measurement.unit}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                            measurement.mode === "gps" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
                          }`}
                        >
                          {measurement.mode === "gps" ? (
                            <>
                              <MapPin size={14} />
                              GPS
                            </>
                          ) : (
                            <>
                              <Map size={14} />
                              Map
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-muted">{measurement.date}</td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 hover:bg-background rounded-lg transition-colors text-foreground hover:text-primary">
                            <Eye size={18} />
                          </button>
                          <button className="p-2 hover:bg-background rounded-lg transition-colors text-foreground hover:text-primary">
                            <Download size={18} />
                          </button>
                          <button
                            onClick={() => handleDeleteMeasurement(measurement.id)}
                            disabled={deleting === measurement.id}
                            className="p-2 hover:bg-background rounded-lg transition-colors text-foreground hover:text-error disabled:opacity-50"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-surface rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm mb-2">{t("dashboard.totalMeasurements")}</p>
                <p className="text-3xl font-bold text-primary">{measurements.length}</p>
              </div>
              <TrendingUp size={32} className="text-primary/20" />
            </div>
          </div>
          <div className="bg-surface rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm mb-2">{t("dashboard.gpsMeasurements")}</p>
                <p className="text-3xl font-bold text-primary">{measurements.filter((m) => m.mode === "gps").length}</p>
              </div>
              <MapPin size={32} className="text-primary/20" />
            </div>
          </div>
          <div className="bg-surface rounded-xl border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm mb-2">{t("dashboard.mapMeasurements")}</p>
                <p className="text-3xl font-bold text-primary">{measurements.filter((m) => m.mode === "map").length}</p>
              </div>
              <Map size={32} className="text-primary/20" />
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  )
}
