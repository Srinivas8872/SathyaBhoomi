"use client"

import Link from "next/link"
import { ArrowLeft, Leaf, MapPin, Users, Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
  const { t, language } = useLanguage()

  const features = [
    {
      icon: MapPin,
      titleEn: "Accurate Measurements",
      titleTe: "ఖచ్చితమైన కొలతలు",
      descEn: "Get precise land measurements using GPS technology and interactive mapping tools.",
      descTe: "GPS టెక్నాలజీ మరియు ఇంటరాక్టివ్ మ్యాపింగ్ సాధనాలను ఉపయోగించి ఖచ్చితమైన భూమి కొలతలను పొందండి.",
    },
    {
      icon: Zap,
      titleEn: "Fast & Easy",
      titleTe: "వేగవంతమైన & సులభం",
      descEn: "Simple interface designed for farmers to measure land quickly without technical knowledge.",
      descTe: "రైతులు సాంకేతిక జ్ఞానం లేకుండా భూమిని త్వరగా కొలవడానికి రూపొందించిన సరళ ఇంటర్‌ఫేస్.",
    },
    {
      icon: Leaf,
      titleEn: "Sustainable Farming",
      titleTe: "సుస్థిర వ్యవసాయం",
      descEn: "Helps farmers optimize their land usage and make informed decisions about crop planning.",
      descTe: "రైతులు తమ భూమి వినియోగాన్ని ఆప్టిమైజ్ చేయడానికి మరియు పంట ప్రణాళన గురించి సమాచారం ఆధారంగా నిర్ణయాలు తీసుకోవడానికి సహాయం చేస్తుంది.",
    },
    {
      icon: Users,
      titleEn: "Community Driven",
      titleTe: "సమాజం ఆధారిత",
      descEn: "Built for farmers, by farmers. We listen to your feedback and continuously improve.",
      descTe: "రైతుల కోసం, రైతుల ద్వారా నిర్మితం. మేము మీ ప్రతిక్రియను వింటాము మరియు నిరంతరం మెరుగుపరుస్తాము.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border/40 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            {language === "en" ? "Back to Home" : "హోమ్‌కు తిరిగి వెళ్లండి"}
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {language === "en" ? "About Sathya Bhoomi" : "సత్య భూమి గురించి"}
          </h1>
          <p className="text-lg text-muted max-w-2xl">
            {language === "en"
              ? "Empowering farmers with accurate land measurement technology"
              : "రైతులను ఖచ్చితమైన భూమి కొలత సాంకేతికతతో సశక్తం చేయడం"}
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-surface border border-border/40 rounded-xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">{language === "en" ? "Our Mission" : "మా లక్ష్యం"}</h2>
            <p className="text-lg text-muted leading-relaxed">
              {language === "en"
                ? "Sathya Bhoomi is dedicated to revolutionizing how farmers measure and manage their land. We believe that accurate land measurement is the foundation of successful farming. Our mission is to provide farmers with easy-to-use, reliable tools that help them make better decisions about their agricultural land."
                : "సత్య భూమి రైతులు తమ భూమిని ఎలా కొలుస్తారు మరియు నిర్వహిస్తారో విప్లవం చేయడానికి అంకితమైనది. ఖచ్చితమైన భూమి కొలత విజయవంతమైన వ్యవసాయం యొక్క ఆధారం అని మేము విశ్వాసం చేస్తాము. రైతులకు సులభంగా ఉపయోగించగల, నమ్మదగిన సాధనాలను అందించడం మా లక్ష్యం, ఇది వారి వ్యవసాయ భూమి గురించి మెరుగైన నిర్ణయాలు తీసుకోవడానికి సహాయం చేస్తుంది."}
            </p>
          </div>

          {/* Features Grid */}
          <h2 className="text-3xl font-bold text-foreground mb-8">
            {language === "en" ? "Why Choose Sathya Bhoomi?" : "సత్య భూమిని ఎందుకు ఎంచుకోండి?"}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="bg-surface border border-border/40 rounded-xl p-6 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {language === "en" ? feature.titleEn : feature.titleTe}
                      </h3>
                      <p className="text-muted">{language === "en" ? feature.descEn : feature.descTe}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/5 to-primary/10 border-t border-border/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            {language === "en" ? "Ready to Get Started?" : "ప్రారంభించడానికి సిద్ధమైనారా?"}
          </h2>
          <p className="text-lg text-muted mb-8">
            {language === "en"
              ? "Join thousands of farmers already using Sathya Bhoomi to measure their land accurately."
              : "సత్య భూమిని ఉపయోగించి తమ భూమిని ఖచ్చితంగా కొలుస్తున్న వేలాది రైతులకు చేరండి."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
            >
              {language === "en" ? "Sign Up Now" : "ఇప్పుడు సైన్ అప్ చేయండి"}
            </Link>
            <Link
              href="/"
              className="px-8 py-3 text-primary font-medium border border-primary rounded-lg hover:bg-primary/10 transition-all"
            >
              {language === "en" ? "Learn More" : "మరింత తెలుసుకోండి"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
