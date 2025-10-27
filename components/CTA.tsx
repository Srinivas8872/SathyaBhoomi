"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function CTA() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary to-secondary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">{t("cta.ready")}</h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">{t("cta.joinThousands")}</p>

        <Link
          href="/signup"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-background shadow-lg hover:shadow-xl transition-all group"
        >
          {t("cta.getStartedFree")}
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>

        <p className="text-white/70 text-sm mt-6">{t("cta.noCardRequired")}</p>
      </div>
    </section>
  )
}
