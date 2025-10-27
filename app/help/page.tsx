"use client"

import { ProtectedRoute } from "@/lib/protected-route"
import DashboardNav from "@/components/DashboardNav"
import MobileBottomNav from "@/components/MobileBottomNav"
import { useState } from "react"
import { HelpCircle, ChevronDown, Mail, Phone, MessageSquare } from "lucide-react"

const faqs = [
  {
    question: "How accurate is the GPS measurement?",
    answer:
      "GPS accuracy depends on several factors including weather, terrain, and device capabilities. Typically, our GPS Walk Mode provides accuracy within 5-10 meters. For better accuracy, use high accuracy mode and avoid dense tree cover.",
  },
  {
    question: "What's the difference between GPS Walk Mode and Map Draw Mode?",
    answer:
      "GPS Walk Mode uses your device's GPS to track your location as you walk around your field. Map Draw Mode allows you to manually click points on a map to define your field boundaries. Choose GPS mode for real-time tracking or Map mode for more control.",
  },
  {
    question: "Can I edit measurements after saving?",
    answer:
      "Currently, you can view and export saved measurements, but editing is not available. You can create a new measurement if you need to make changes.",
  },
  {
    question: "What file formats can I export?",
    answer:
      "You can export your measurements in PDF, PNG, JPEG, and CSV formats. Each format is useful for different purposes - PDF for reports, images for sharing, and CSV for data analysis.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes, all your data is encrypted and stored securely using Firebase. We use industry-standard security practices to protect your information.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach our support team via email at support@sathyabhoomi.com or use the contact form below. We typically respond within 24 hours.",
  },
]

export default function HelpPage() {
  return (
    <ProtectedRoute>
      <HelpContent />
    </ProtectedRoute>
  )
}

function HelpContent() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <DashboardNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 flex items-center gap-2 sm:gap-3">
            <HelpCircle className="text-primary flex-shrink-0" size={28} />
            Help & Support
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-muted">Find answers to common questions and get support</p>
        </div>

        {/* FAQ Section */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-surface rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full p-4 sm:p-6 flex items-center justify-between hover:bg-background transition-colors text-left gap-3"
                >
                  <p className="font-semibold text-foreground text-sm sm:text-base">{faq.question}</p>
                  <ChevronDown
                    size={20}
                    className={`text-primary transition-transform flex-shrink-0 ${expandedFAQ === index ? "rotate-180" : ""}`}
                  />
                </button>
                {expandedFAQ === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-border">
                    <p className="text-sm sm:text-base text-muted">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl border border-primary/20 p-6 sm:p-8 mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">Still Need Help?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <a
              href="mailto:support@sathyabhoomi.com"
              className="p-4 sm:p-6 bg-surface rounded-lg border border-border hover:border-primary transition-all group"
            >
              <Mail size={24} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Email Support</h3>
              <p className="text-xs sm:text-sm text-muted">support@sathyabhoomi.com</p>
            </a>

            <a
              href="tel:+919876543210"
              className="p-4 sm:p-6 bg-surface rounded-lg border border-border hover:border-primary transition-all group"
            >
              <Phone size={24} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Phone Support</h3>
              <p className="text-xs sm:text-sm text-muted">+91 9876 543 210</p>
            </a>

            <button className="p-4 sm:p-6 bg-surface rounded-lg border border-border hover:border-primary transition-all group">
              <MessageSquare size={24} className="text-primary mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Live Chat</h3>
              <p className="text-xs sm:text-sm text-muted">Chat with our team</p>
            </button>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-surface rounded-xl border border-border p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6">Tips for Best Results</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Enable High Accuracy</h3>
                <p className="text-xs sm:text-sm text-muted">
                  Turn on high accuracy GPS in settings for better precision
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Walk Slowly</h3>
                <p className="text-xs sm:text-sm text-muted">Walk at a steady pace around your field boundaries</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Complete the Loop</h3>
                <p className="text-xs sm:text-sm text-muted">
                  Make sure to return to your starting point to close the boundary
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Avoid Obstacles</h3>
                <p className="text-xs sm:text-sm text-muted">
                  Stay away from tall buildings and dense trees for better signal
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <MobileBottomNav />
    </div>
  )
}
