"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import LanguageSwitcher from "./LanguageSwitcher"
import ThemeSwitcher from "./ThemeSwitcher"
import Logo from "./Logo"
import { useLanguage } from "@/lib/language-context"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-surface/80 dark:bg-surface/70 border-b border-border/40 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Logo className="w-10 h-10" />
          <span className="font-bold text-xl text-foreground hidden sm:inline group-hover:text-primary transition-colors">
            Sathya Bhoomi
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-foreground hover:text-primary transition-colors">
            {t("landing.features")}
          </Link>
          <Link href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
            {t("landing.howItWorks")}
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition-colors">
            {t("nav.about")}
          </Link>
        </div>

        {/* Theme & Language Switchers */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
          <Link
            href="/login"
            className="px-6 py-2 text-primary font-medium hover:bg-primary hover:text-white rounded-lg transition-all"
          >
            {t("common.login")}
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
          >
            {t("landing.getStarted")}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-background rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface/95 dark:bg-surface/90 backdrop-blur-md border-t border-border/40 animate-fade-in">
          <div className="px-4 py-4 space-y-4">
            <Link href="#features" className="block text-foreground hover:text-primary transition-colors">
              {t("landing.features")}
            </Link>
            <Link href="#how-it-works" className="block text-foreground hover:text-primary transition-colors">
              {t("landing.howItWorks")}
            </Link>
            <Link href="/about" className="block text-foreground hover:text-primary transition-colors">
              {t("nav.about")}
            </Link>
            <div className="flex gap-2 pt-4 border-t border-border/40">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
            <div className="pt-4 border-t border-border/40 space-y-2">
              <Link
                href="/login"
                className="block px-4 py-2 text-center text-primary font-medium hover:bg-background rounded-lg transition-all"
              >
                {t("common.login")}
              </Link>
              <Link
                href="/signup"
                className="block px-4 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all text-center"
              >
                {t("landing.getStarted")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
