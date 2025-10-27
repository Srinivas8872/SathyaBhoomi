"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Mail, Lock, User, ArrowRight, AlertCircle } from "lucide-react"
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth"
import { auth, db } from "@/lib/firebase"
import { doc, setDoc } from "firebase/firestore"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useLanguage } from "@/lib/language-context"
import Logo from "@/components/Logo"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { user } = useAuth()
  const { t } = useLanguage()

  if (user) {
    router.push("/dashboard")
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError(t("auth.passwordsDoNotMatch"))
      return
    }

    if (formData.password.length < 6) {
      setError(t("auth.passwordTooShort"))
      return
    }

    setLoading(true)

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password)

      await updateProfile(userCredential.user, {
        displayName: formData.name,
      })

      await setDoc(doc(db, "users", userCredential.user.uid), {
        name: formData.name,
        email: formData.email,
        createdAt: new Date(),
        measurements: [],
      })

      router.push("/dashboard")
    } catch (err: any) {
      const errorMessage =
        err.code === "auth/email-already-in-use"
          ? t("auth.emailAlreadyInUse")
          : err.code === "auth/invalid-email"
            ? t("auth.invalidEmail")
            : err.code === "auth/weak-password"
              ? t("auth.weakPassword")
              : t("auth.signupFailed")

      setError(errorMessage)
      console.error("Signup error:", err)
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
          <h1 className="text-2xl font-bold text-foreground mb-2">{t("auth.createAccount")}</h1>
          <p className="text-muted mb-8">{t("auth.joinThousands")}</p>

          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error rounded-lg flex items-start gap-3">
              <AlertCircle size={20} className="text-error flex-shrink-0 mt-0.5" />
              <p className="text-error text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.fullName")}</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-muted" size={20} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Farmer"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.emailAddress")}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-muted" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("auth.confirmPassword")}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-muted" size={20} />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-border mt-1" required disabled={loading} />
              <span className="text-sm text-muted">
                {t("auth.iAgreeToThe")}{" "}
                <Link href="#" className="text-primary hover:text-primary-dark transition-colors">
                  {t("auth.termsOfService")}
                </Link>{" "}
                {t("auth.and")}{" "}
                <Link href="#" className="text-primary hover:text-primary-dark transition-colors">
                  {t("auth.privacyPolicy")}
                </Link>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group"
            >
              {loading ? t("auth.creatingAccount") : t("auth.createAccount")}
              {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-muted text-sm">{t("auth.or")}</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          {/* Login Link */}
          <p className="text-center text-muted">
            {t("auth.alreadyHaveAccount")}{" "}
            <Link href="/login" className="text-primary font-semibold hover:text-primary-dark transition-colors">
              {t("auth.signIn")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
