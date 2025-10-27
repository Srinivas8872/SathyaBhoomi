"use client"

import { MapPin, Smartphone, Download, Lock, Zap, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function Features() {
  const { t } = useLanguage()

  const features = [
    {
      icon: MapPin,
      title: t("features.gpsWalkMode"),
      description: t("features.gpsWalkDesc"),
    },
    {
      icon: Smartphone,
      title: t("features.mapDrawMode"),
      description: t("features.mapDrawDesc"),
    },
    {
      icon: Download,
      title: t("features.exportShare"),
      description: t("features.exportShareDesc"),
    },
    {
      icon: Lock,
      title: t("features.securePrivate"),
      description: t("features.securePrivateDesc"),
    },
    {
      icon: Zap,
      title: t("features.instantCalc"),
      description: t("features.instantCalcDesc"),
    },
    {
      icon: Globe,
      title: t("features.multiLanguage"),
      description: t("features.multiLanguageDesc"),
    },
  ]

  return (
    <section id="features" className="py-12 sm:py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            {t("landing.features")}
          </h2>
          <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto px-2">
            Everything you need to measure, track, and manage your farmland efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 sm:p-8 bg-background rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                  <Icon size={24} className="text-primary group-hover:text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base text-muted leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
