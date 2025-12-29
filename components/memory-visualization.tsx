"use client"

export default function MemoryVisualization() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <svg viewBox="0 0 400 300" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(100, 200, 255, 0.05)" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(100, 200, 255, 0.3)" />
            <stop offset="100%" stopColor="rgba(100, 200, 255, 0.05)" />
          </radialGradient>
        </defs>

        {/* Grid background */}
        <rect width="400" height="300" fill="url(#grid)" />

        {/* Central memory node */}
        <circle cx="200" cy="150" r="30" fill="url(#centerGlow)" className="memory-pulse" />
        <circle cx="200" cy="150" r="30" fill="none" stroke="rgba(100, 200, 255, 0.6)" strokeWidth="1" />

        {/* Memory orbits */}
        <circle
          cx="200"
          cy="150"
          r="80"
          fill="none"
          stroke="rgba(100, 200, 255, 0.1)"
          strokeWidth="1"
          strokeDasharray="5,5"
        />
        <circle
          cx="200"
          cy="150"
          r="120"
          fill="none"
          stroke="rgba(100, 200, 255, 0.05)"
          strokeWidth="1"
          strokeDasharray="5,5"
        />

        {/* Orbiting nodes */}
        {[0, 120, 240].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x1 = 200 + Math.cos(rad) * 80
          const y1 = 150 + Math.sin(rad) * 80
          const x2 = 200 + Math.cos(rad) * 120
          const y2 = 150 + Math.sin(rad) * 120

          return (
            <g key={angle}>
              {/* Connection lines */}
              <line x1="200" y1="150" x2={x1} y2={y1} stroke="rgba(100, 200, 255, 0.15)" strokeWidth="1" />
              <line x1="200" y1="150" x2={x2} y2={y2} stroke="rgba(100, 200, 255, 0.08)" strokeWidth="0.5" />

              {/* Node pairs */}
              <circle
                cx={x1}
                cy={y1}
                r="8"
                fill="none"
                stroke="rgba(100, 200, 255, 0.5)"
                strokeWidth="1"
                className="memory-float"
                style={{ animationDelay: `${(angle / 360) * 6}s` }}
              />
              <circle
                cx={x2}
                cy={y2}
                r="5"
                fill="rgba(100, 200, 255, 0.2)"
                className="memory-pulse"
                style={{ animationDelay: `${((angle + 180) / 360) * 4}s` }}
              />
            </g>
          )
        })}

        {/* Data flow indicators */}
        <g opacity="0.3">
          <path
            d="M 120 150 Q 160 100 200 150 T 280 150"
            fill="none"
            stroke="rgba(100, 200, 255, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="4,4"
          />
        </g>
      </svg>
    </div>
  )
}
