"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, MapPin, Map, User, Settings } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function MobileBottomNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: t("nav.dashboard") },
    { href: "/gps-mode", icon: MapPin, label: t("nav.gpsMode") },
    { href: "/map-mode", icon: Map, label: t("nav.mapMode") },
    { href: "/profile", icon: User, label: t("nav.profile") },
    { href: "/settings", icon: Settings, label: t("nav.settings") },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-surface/95 dark:bg-surface/90 backdrop-blur-md border-t border-border/40 shadow-lg">
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
              isActive(href) ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
            }`}
            title={label}
          >
            <Icon size={20} />
            <span className="text-xs font-medium">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
