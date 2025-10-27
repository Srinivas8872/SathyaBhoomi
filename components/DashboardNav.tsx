"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, LogOut, Settings, User, HelpCircle, MapPin, Map } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useLanguage } from "@/lib/language-context"
import LanguageSwitcher from "./LanguageSwitcher"
import ThemeSwitcher from "./ThemeSwitcher"
import Logo from "./Logo"
import { useRouter } from "next/navigation"

export default function DashboardNav() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-surface/80 dark:bg-surface/70 border-b border-border/40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <Logo className="w-10 h-10" />
          <span className="font-bold text-xl text-foreground hidden sm:inline group-hover:text-primary transition-colors">
            Sathya Bhoomi
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/dashboard" className="text-foreground hover:text-primary transition-colors font-medium">
            {t("nav.dashboard")}
          </Link>
          <Link
            href="/gps-mode"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
          >
            <MapPin size={18} />
            {t("nav.gpsMode")}
          </Link>
          <Link
            href="/map-mode"
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
          >
            <Map size={18} />
            {t("nav.mapMode")}
          </Link>
        </div>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <Link
            href="/profile"
            className="p-2 hover:bg-background rounded-lg transition-colors"
            title={t("nav.profile")}
          >
            <User size={20} className="text-foreground" />
          </Link>
          <Link href="/help" className="p-2 hover:bg-background rounded-lg transition-colors" title={t("nav.help")}>
            <HelpCircle size={20} className="text-foreground" />
          </Link>
          <Link
            href="/settings"
            className="p-2 hover:bg-background rounded-lg transition-colors"
            title={t("nav.settings")}
          >
            <Settings size={20} className="text-foreground" />
          </Link>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-error/10 rounded-lg transition-colors text-error"
            title={t("nav.logout")}
          >
            <LogOut size={20} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-background rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface/95 dark:bg-surface/90 backdrop-blur-md border-t border-border/40 animate-fade-in">
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors font-medium"
            >
              {t("nav.dashboard")}
            </Link>
            <Link
              href="/gps-mode"
              className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors font-medium flex items-center gap-2"
            >
              <MapPin size={18} />
              {t("nav.gpsMode")}
            </Link>
            <Link
              href="/map-mode"
              className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors font-medium flex items-center gap-2"
            >
              <Map size={18} />
              {t("nav.mapMode")}
            </Link>
            <div className="border-t border-border/40 pt-2 mt-2 space-y-2">
              <div className="px-4 py-2 flex gap-2">
                <LanguageSwitcher />
                <ThemeSwitcher />
              </div>
              <Link
                href="/profile"
                className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors flex items-center gap-2"
              >
                <User size={18} />
                {t("nav.profile")}
              </Link>
              <Link
                href="/help"
                className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors flex items-center gap-2"
              >
                <HelpCircle size={18} />
                {t("nav.help")}
              </Link>
              <Link
                href="/settings"
                className="block px-4 py-2 text-foreground hover:bg-background rounded-lg transition-colors flex items-center gap-2"
              >
                <Settings size={18} />
                {t("nav.settings")}
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-error hover:bg-error/10 rounded-lg transition-colors flex items-center gap-2"
              >
                <LogOut size={18} />
                {t("nav.logout")}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
