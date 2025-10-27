"use client"

import { useLanguage } from "@/lib/language-context"

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-1 bg-surface border border-border rounded-full p-1 shadow-sm hover:shadow-md transition-shadow">
      {/* English Button */}
      <button
        onClick={() => setLanguage("en")}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
          language === "en" ? "bg-primary text-white shadow-md scale-105" : "text-foreground hover:text-primary"
        }`}
      >
        English
      </button>

      {/* Telugu Button */}
      <button
        onClick={() => setLanguage("te")}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
          language === "te" ? "bg-primary text-white shadow-md scale-105" : "text-foreground hover:text-primary"
        }`}
      >
        Telugu
      </button>
    </div>
  )
}
