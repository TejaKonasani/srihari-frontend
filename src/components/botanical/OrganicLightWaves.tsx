'use client'

export function OrganicLightWaves({ subtle = false }: { subtle?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Flowing translucent sage & champagne light ribbons (no hard bottom edge) */}
      <svg
        viewBox="0 0 1440 500"
        preserveAspectRatio="none"
        className={`animate-ribbon absolute inset-0 w-[112%] -left-[6%] h-full ${
          subtle ? 'opacity-45' : 'opacity-80'
        }`}
        fill="none"
      >
        <path
          d="M-80 340 C 240 210, 560 410, 920 240 C 1180 120, 1340 260, 1520 170"
          stroke="url(#ribbonSage1)"
          strokeWidth="48"
          strokeLinecap="round"
        />
        <path
          d="M-80 260 C 280 370, 620 140, 980 290 C 1220 385, 1360 220, 1520 260"
          stroke="url(#ribbonChampagne)"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <path
          d="M-60 400 C 320 280, 680 440, 1060 290 C 1260 210, 1390 310, 1520 240"
          stroke="url(#ribbonHighlight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="ribbonSage1" x1="0" y1="200" x2="1440" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--wave-1)" stopOpacity="0" />
            <stop offset="0.35" stopColor="var(--wave-1)" stopOpacity="0.28" />
            <stop offset="0.7" stopColor="var(--wave-2)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--wave-1)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonChampagne" x1="0" y1="250" x2="1440" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--wave-2)" stopOpacity="0" />
            <stop offset="0.45" stopColor="var(--wave-2)" stopOpacity="0.32" />
            <stop offset="0.8" stopColor="var(--wave-1)" stopOpacity="0.2" />
            <stop offset="1" stopColor="var(--wave-2)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonHighlight" x1="0" y1="300" x2="1440" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
