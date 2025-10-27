"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "@/lib/firebase"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useLanguage } from "@/lib/language-context"
import Logo from "@/components/Logo"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { user } = useAuth()
  const { t } = useLanguage()

  if (user) {
    router.push("/dashboard")
    return null
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      router.push("/dashboard")
    } catch (err: any) {
      const errorMessage =
        err.code === "auth/user-not-found"
          ? t("auth.emailNotFound")
          : err.code === "auth/wrong-password"
            ? t("auth.incorrectPassword")
            : err.code === "auth/invalid-email"
              ? t("auth.invalidEmail")
              : t("auth.loginFailed")

      setError(errorMessage)
      console.error("Login error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-surface flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Logo className="w-12 h-12" />
          <span className="font-bold text-2xl text-foreground">Sathya Bhoomi</span>
        </Link>

        {/* Form Card */}
        <div className="bg-surface rounded-2xl border border-border shadow-lg p-8 animate-fade-in">
          <h1 className="text-2xl font-bold text-foreground mb-2">{t("auth.welcomeBack")}</h1>
          <p className="text-muted mb-8">{t("auth.signInToAccount")}</p>

          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error rounded-lg flex items-start gap-3">
              <AlertCircle size={20} className="text-error flex-shrink-0 mt-0.5" />
              <p className="text-error text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.emailAddress")}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-muted" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.password")}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-muted" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border" disabled={loading} />
                <span className="text-muted">{t("auth.rememberMe")}</span>
              </label>
              <Link href="#" className="text-primary hover:text-primary-dark transition-colors">
                {t("auth.forgotPassword")}
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
            >
              {loading ? t("auth.signingIn") : t("auth.signIn")}
              {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-muted text-sm">{t("auth.or")}</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-muted">
            {t("auth.dontHaveAccount")}{" "}
            <Link href="/signup" className="text-primary font-semibold hover:text-primary-dark transition-colors">
              {t("auth.signUp")}
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-muted text-sm mt-8">
          {t("auth.bySigningIn")}{" "}
          <Link href="#" className="text-primary hover:text-primary-dark transition-colors">
            {t("auth.termsOfService")}
          </Link>
        </p>
      </div>
    </div>
  )
}
