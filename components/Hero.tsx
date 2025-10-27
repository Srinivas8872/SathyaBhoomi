"use client"

import Link from "next/link"
import { ArrowRight, MapPin, Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-surface to-background py-12 sm:py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-secondary opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
              <Zap size={16} className="text-primary" />
              <span className="text-xs sm:text-sm font-medium text-primary">Smart Land Measurement</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              {t("landing.title").split(" ").slice(0, 4).join(" ")}{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {t("landing.title").split(" ").slice(4).join(" ")}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted mb-6 sm:mb-8 leading-relaxed">{t("landing.subtitle")}</p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark shadow-lg hover:shadow-xl transition-all group text-sm sm:text-base"
              >
                {t("landing.startMeasuring")}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all text-sm sm:text-base"
              >
                <MapPin size={20} />
                {t("landing.learnMoreBtn")}
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-border">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-primary">10K+</p>
                <p className="text-xs sm:text-sm text-muted">{t("landing.stats.activeFarmers")}</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-primary">50K+</p>
                <p className="text-xs sm:text-sm text-muted">{t("landing.stats.measurements")}</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-primary">99%</p>
                <p className="text-xs sm:text-sm text-muted">{t("landing.stats.accuracy")}</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-slide-in-right hidden sm:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                <svg viewBox="0 0 400 400" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Farmland illustration */}
                  <rect width="400" height="400" fill="#FAFAF8" />

                  {/* Sky */}
                  <rect width="400" height="200" fill="#E3F2FD" />

                  {/* Sun */}
                  <circle cx="350" cy="50" r="30" fill="#FFB74D" />

                  {/* Fields */}
                  <rect y="200" width="400" height="50" fill="#81C784" />
                  <rect y="250" width="400" height="50" fill="#66BB6A" />
                  <rect y="300" width="400" height="100" fill="#795548" />

                  {/* GPS Pin */}
                  <g transform="translate(200, 150)">
                    <circle cx="0" cy="0" r="15" fill="#4CAF50" opacity="0.2" />
                    <circle cx="0" cy="0" r="10" fill="#4CAF50" />
                    <path d="M 0 -5 L 3 5 L -3 5 Z" fill="white" />
                  </g>

                  {/* Measurement lines */}
                  <line x1="100" y1="200" x2="300" y2="200" stroke="#4CAF50" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="100" y1="200" x2="100" y2="300" stroke="#4CAF50" strokeWidth="2" strokeDasharray="5,5" />

                  {/* Trees */}
                  <g transform="translate(80, 180)">
                    <rect x="-3" y="0" width="6" height="20" fill="#795548" />
                    <circle cx="0" cy="-10" r="15" fill="#4CAF50" />
                  </g>
                  <g transform="translate(320, 180)">
                    <rect x="-3" y="0" width="6" height="20" fill="#795548" />
                    <circle cx="0" cy="-10" r="15" fill="#4CAF50" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
