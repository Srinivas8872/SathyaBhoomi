"use client"

import { useState, useEffect } from "react"
import { CheckCircle, AlertCircle, Loader } from "lucide-react"
import { auth, db } from "@/lib/firebase"
import { collection, getDocs, query, limit } from "firebase/firestore"
import Link from "next/link"

interface CheckResult {
  name: string
  status: "checking" | "success" | "error"
  message: string
}

export default function SetupPage() {
  const [checks, setChecks] = useState<CheckResult[]>([
    { name: "Firebase Initialization", status: "checking", message: "Checking..." },
    { name: "Firestore Connection", status: "checking", message: "Checking..." },
    { name: "Authentication", status: "checking", message: "Checking..." },
    { name: "Environment Variables", status: "checking", message: "Checking..." },
  ])

  useEffect(() => {
    const runChecks = async () => {
      const newChecks = [...checks]

      // Check 1: Firebase Initialization
      try {
        if (auth && db) {
          newChecks[0] = {
            name: "Firebase Initialization",
            status: "success",
            message: "Firebase initialized successfully",
          }
        } else {
          newChecks[0] = { name: "Firebase Initialization", status: "error", message: "Firebase not initialized" }
        }
      } catch (error) {
        newChecks[0] = { name: "Firebase Initialization", status: "error", message: "Firebase initialization failed" }
      }

      // Check 2: Firestore Connection
      try {
        const q = query(collection(db, "measurements"), limit(1))
        await getDocs(q)
        newChecks[1] = { name: "Firestore Connection", status: "success", message: "Connected to Firestore" }
      } catch (error: any) {
        newChecks[1] = {
          name: "Firestore Connection",
          status: "error",
          message: `Firestore error: ${error.message}`,
        }
      }

      // Check 3: Authentication
      try {
        if (auth.currentUser) {
          newChecks[2] = {
            name: "Authentication",
            status: "success",
            message: `Logged in as: ${auth.currentUser.email}`,
          }
        } else {
          newChecks[2] = { name: "Authentication", status: "error", message: "Not authenticated" }
        }
      } catch (error) {
        newChecks[2] = { name: "Authentication", status: "error", message: "Authentication check failed" }
      }

      // Check 4: Environment Variables
      try {
        const hasApiKey = !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY
        const hasProjectId = !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
        const hasAuthDomain = !!process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN

        if (hasApiKey && hasProjectId && hasAuthDomain) {
          newChecks[3] = { name: "Environment Variables", status: "success", message: "All required variables set" }
        } else {
          newChecks[3] = {
            name: "Environment Variables",
            status: "error",
            message: "Missing environment variables. See FIRESTORE_SETUP.md",
          }
        }
      } catch (error) {
        newChecks[3] = { name: "Environment Variables", status: "error", message: "Could not verify variables" }
      }

      setChecks(newChecks)
    }

    runChecks()
  }, [])

  const allSuccess = checks.every((c) => c.status === "success")

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Setup Verification</h1>
          <p className="text-muted">Check if your Firestore integration is properly configured</p>
        </div>

        <div className="bg-surface rounded-xl border border-border p-8 space-y-6">
          {checks.map((check, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="mt-1">
                {check.status === "checking" && <Loader size={24} className="text-primary animate-spin" />}
                {check.status === "success" && <CheckCircle size={24} className="text-success" />}
                {check.status === "error" && <AlertCircle size={24} className="text-error" />}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{check.name}</h3>
                <p className={`text-sm ${check.status === "error" ? "text-error" : "text-muted"}`}>{check.message}</p>
              </div>
            </div>
          ))}
        </div>

        {allSuccess ? (
          <div className="mt-8 p-6 bg-success/10 border border-success rounded-xl">
            <h2 className="text-lg font-semibold text-success mb-2">All checks passed!</h2>
            <p className="text-muted mb-4">Your Firestore integration is properly configured.</p>
            <Link
              href="/dashboard"
              className="inline-block px-6 py-2 bg-success text-white rounded-lg hover:bg-success/90"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="mt-8 p-6 bg-error/10 border border-error rounded-xl">
            <h2 className="text-lg font-semibold text-error mb-2">Setup incomplete</h2>
            <p className="text-muted mb-4">Please follow the setup guide to configure Firestore properly.</p>
            <Link
              href="/FIRESTORE_SETUP.md"
              className="inline-block px-6 py-2 bg-error text-white rounded-lg hover:bg-error/90"
            >
              View Setup Guide
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
