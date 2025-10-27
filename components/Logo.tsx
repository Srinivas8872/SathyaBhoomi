export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="50" cy="50" r="48" fill="url(#logoGradient)" />

      {/* Soil/Ground */}
      <ellipse cx="50" cy="70" rx="35" ry="12" fill="rgba(255,255,255,0.15)" />

      {/* Plant stem */}
      <path d="M 50 70 Q 48 55 50 40" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Left leaf */}
      <path d="M 50 50 Q 40 45 35 48 Q 40 50 50 52" fill="white" opacity="0.9" />

      {/* Right leaf */}
      <path d="M 50 50 Q 60 45 65 48 Q 60 50 50 52" fill="white" opacity="0.9" />

      {/* Top leaf */}
      <path d="M 50 40 Q 48 30 50 25 Q 52 30 50 40" fill="white" opacity="0.85" />

      {/* Flower/seed head */}
      <circle cx="50" cy="25" r="4" fill="white" />
      <circle cx="46" cy="22" r="2.5" fill="white" opacity="0.8" />
      <circle cx="54" cy="22" r="2.5" fill="white" opacity="0.8" />
      <circle cx="48" cy="28" r="2.5" fill="white" opacity="0.8" />
      <circle cx="52" cy="28" r="2.5" fill="white" opacity="0.8" />

      {/* Gradient definition */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
      </defs>
    </svg>
  )
}
