"use client"

import type React from "react"

import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import MobileBottomNav from "@/components/MobileBottomNav"
import { useAuth } from "@/lib/auth-context"
import { db } from "@/lib/firebase"
import { doc, getDoc, updateDoc } from "firebase/firestore"
import { useState, useEffect } from "react"
import { User, Save, AlertCircle } from "lucide-react"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  )
}

function ProfileContent() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    farmSize: "",
  })

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid))
        if (userDoc.exists()) {
          const data = userDoc.data()
          setFormData({
            name: data.name || "",
            email: data.email || "",
            phone: data.phone || "",
            location: data.location || "",
            farmSize: data.farmSize || "",
          })
        }
      } catch (err) {
        setError("Failed to load profile data")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = async () => {
    if (!user) return

    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      await updateDoc(doc(db, "users", user.uid), formData)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError("Failed to save profile")
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2 sm:gap-3">
            <User className="text-primary flex-shrink-0" size={28} />
            My Profile
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted">Manage your account information and preferences</p>
        </div>

        {error && (
          <div className="mb-6 p-3 sm:p-4 bg-error/10 border border-error rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="text-error flex-shrink-0 mt-0.5" />
            <p className="text-error text-xs sm:text-sm">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-3 sm:p-4 bg-success/10 border border-success rounded-lg text-success text-xs sm:text-sm font-medium animate-fade-in">
            Profile updated successfully!
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted">Loading profile...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Info */}
              <div className="bg-surface rounded-xl border border-border p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">Basic Information</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-border rounded-lg bg-background text-muted cursor-not-allowed text-sm sm:text-base"
                    />
                    <p className="text-xs text-muted mt-1">Email cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                      Total Farm Size (acres)
                    </label>
                    <input
                      type="number"
                      name="farmSize"
                      value={formData.farmSize}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      placeholder="0"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="mt-8 w-full py-2 sm:py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Save size={20} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20 p-6">
                <h3 className="font-semibold text-foreground mb-4 text-sm sm:text-base">Account Status</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs sm:text-sm text-muted mb-1">Account Type</p>
                    <p className="font-medium text-foreground text-sm sm:text-base">Free User</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted mb-1">Member Since</p>
                    <p className="font-medium text-foreground text-sm sm:text-base">
                      {new Date().toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-muted mb-1">Status</p>
                    <span className="inline-block px-3 py-1 bg-success/10 text-success rounded-full text-xs sm:text-sm font-medium">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4 text-sm sm:text-base">Quick Links</h3>
                <div className="space-y-2">
                  <a
                    href="/help"
                    className="block px-4 py-2 text-primary hover:bg-background rounded-lg transition-colors text-sm sm:text-base"
                  >
                    Help & Support
                  </a>
                  <a
                    href="/settings"
                    className="block px-4 py-2 text-primary hover:bg-background rounded-lg transition-colors text-sm sm:text-base"
                  >
                    Settings
                  </a>
                  <a
                    href="/dashboard"
                    className="block px-4 py-2 text-primary hover:bg-background rounded-lg transition-colors text-sm sm:text-base"
                  >
                    Back to Dashboard
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <MobileBottomNav />
    </div>
  )
}
