'use client'

export function OrganicLightWaves({ subtle = false }: { subtle?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className={`animate-ribbon absolute -top-12 -left-[5%] w-[110%] h-[320px] md:h-[420px] ${
          subtle ? 'opacity-40' : 'opacity-75'
        }`}
        fill="none"
      >
        <path
          d="M-60 240 C 260 110, 560 330, 900 180 C 1140 75, 1320 200, 1520 130 L 1520 420 L -60 420 Z"
          fill="url(#waveSage)"
        />
        <path
          d="M-60 280 C 310 180, 620 350, 980 210 C 1200 125, 1360 230, 1520 180"
          stroke="url(#waveChampagne)"
          strokeWidth="3"
        />
        <defs>
          <linearGradient id="waveSage" x1="0" y1="120" x2="1440" y2="380" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C7D9B5" stopOpacity="0.18" />
            <stop offset="0.5" stopColor="#F2DFC3" stopOpacity="0.16" />
            <stop offset="1" stopColor="#819B70" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="waveChampagne" x1="0" y1="200" x2="1440" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F2DFC3" stopOpacity="0" />
            <stop offset="0.5" stopColor="#F2DFC3" stopOpacity="0.55" />
            <stop offset="1" stopColor="#C7D9B5" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
