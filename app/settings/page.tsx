"use client"

import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import MobileBottomNav from "@/components/MobileBottomNav"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"
import { Settings, Bell, Lock, Eye, Trash2, LogOut, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  )
}

function SettingsContent() {
  const { logout } = useAuth()
  const router = useRouter()
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    darkMode: false,
    highAccuracy: true,
  })
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleSettingChange = (key: string) => {
    setSettings({
      ...settings,
      [key]: !settings[key as keyof typeof settings],
    })
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2 sm:gap-3">
            <Settings className="text-primary flex-shrink-0" size={28} />
            Settings
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted">Manage your preferences and account settings</p>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-surface rounded-xl border border-border p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6 gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Bell size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Notifications</h2>
                  <p className="text-xs sm:text-sm text-muted">Manage how you receive updates</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 sm:p-4 bg-background rounded-lg cursor-pointer hover:bg-background/80 transition-colors">
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Push Notifications</p>
                  <p className="text-xs sm:text-sm text-muted">Receive notifications about your measurements</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={() => handleSettingChange("notifications")}
                  className="w-5 h-5 rounded flex-shrink-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 sm:p-4 bg-background rounded-lg cursor-pointer hover:bg-background/80 transition-colors">
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Email Updates</p>
                  <p className="text-xs sm:text-sm text-muted">Receive weekly summaries and tips</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailUpdates}
                  onChange={() => handleSettingChange("emailUpdates")}
                  className="w-5 h-5 rounded flex-shrink-0"
                />
              </label>
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="bg-surface rounded-xl border border-border p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6 gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lock size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Privacy & Security</h2>
                  <p className="text-xs sm:text-sm text-muted">Control your data and security settings</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 sm:p-4 bg-background rounded-lg cursor-pointer hover:bg-background/80 transition-colors">
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">High Accuracy GPS</p>
                  <p className="text-xs sm:text-sm text-muted">
                    Use high accuracy location tracking (uses more battery)
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.highAccuracy}
                  onChange={() => handleSettingChange("highAccuracy")}
                  className="w-5 h-5 rounded flex-shrink-0"
                />
              </label>

              <button className="w-full p-3 sm:p-4 bg-background rounded-lg hover:bg-background/80 transition-colors text-left flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">Change Password</p>
                  <p className="text-xs sm:text-sm text-muted">Update your account password</p>
                </div>
                <span className="text-primary">→</span>
              </button>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-surface rounded-xl border border-border p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6 gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Appearance</h2>
                  <p className="text-xs sm:text-sm text-muted">Customize how the app looks</p>
                </div>
              </div>
            </div>

            <label className="flex items-center justify-between p-3 sm:p-4 bg-background rounded-lg cursor-pointer hover:bg-background/80 transition-colors">
              <div>
                <p className="font-medium text-foreground text-sm sm:text-base">Dark Mode</p>
                <p className="text-xs sm:text-sm text-muted">Use dark theme for the interface</p>
              </div>
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={() => handleSettingChange("darkMode")}
                className="w-5 h-5 rounded flex-shrink-0"
              />
            </label>
          </div>

          {/* Danger Zone */}
          <div className="bg-error/5 rounded-xl border border-error/20 p-6 sm:p-8">
            <div className="flex items-start justify-between mb-6 gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 sm:w-12 h-10 sm:h-12 bg-error/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={20} className="text-error" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">Danger Zone</h2>
                  <p className="text-xs sm:text-sm text-muted">Irreversible actions</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleLogout}
                className="w-full p-3 sm:p-4 bg-background hover:bg-background/80 rounded-lg transition-colors text-left flex items-center justify-between border border-border"
              >
                <div className="flex items-center gap-3">
                  <LogOut size={20} className="text-foreground flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-sm sm:text-base">Logout</p>
                    <p className="text-xs sm:text-sm text-muted">Sign out from your account</p>
                  </div>
                </div>
                <span className="text-foreground">→</span>
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full p-3 sm:p-4 bg-error/10 hover:bg-error/20 rounded-lg transition-colors text-left flex items-center justify-between border border-error/20"
              >
                <div className="flex items-center gap-3">
                  <Trash2 size={20} className="text-error flex-shrink-0" />
                  <div>
                    <p className="font-medium text-error text-sm sm:text-base">Delete Account</p>
                    <p className="text-xs sm:text-sm text-error/70">Permanently delete your account and data</p>
                  </div>
                </div>
                <span className="text-error">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-xl border border-border p-6 sm:p-8 max-w-md w-full animate-fade-in">
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4">Delete Account?</h3>
              <p className="text-sm sm:text-base text-muted mb-6">
                This action cannot be undone. All your measurements and data will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2 border-2 border-border text-foreground rounded-lg hover:bg-background transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button className="flex-1 py-2 bg-error text-white rounded-lg hover:bg-error/90 transition-colors text-sm sm:text-base">
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <MobileBottomNav />
    </div>
  )
}
