'use client'

interface FloatingLeavesProps {
  density?: 'hero' | 'section' | 'minimal'
}

const LEAVES = [
  { id: 1, top: '8%', left: '4%', size: 38, rotate: 18, anim: 'animate-leaf-slow', delay: '0s', opacity: 0.45 },
  { id: 2, top: '16%', right: '6%', size: 46, rotate: -24, anim: 'animate-leaf-reverse', delay: '2s', opacity: 0.4 },
  { id: 3, top: '58%', left: '2%', size: 30, rotate: 42, anim: 'animate-leaf-reverse', delay: '4s', opacity: 0.35 },
  { id: 4, bottom: '12%', right: '8%', size: 42, rotate: -14, anim: 'animate-leaf-slow', delay: '1s', opacity: 0.42 },
  { id: 5, top: '34%', left: '44%', size: 26, rotate: 28, anim: 'animate-leaf-slow', delay: '3s', opacity: 0.3 },
  { id: 6, bottom: '22%', left: '26%', size: 34, rotate: -35, anim: 'animate-leaf-reverse', delay: '5s', opacity: 0.32 },
]

export function FloatingLeaves({ density = 'hero' }: FloatingLeavesProps) {
  const count = density === 'hero' ? 6 : density === 'section' ? 3 : 2
  const visibleLeaves = LEAVES.slice(0, count)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {visibleLeaves.map((leaf, index) => (
        <svg
          key={leaf.id}
          viewBox="0 0 64 64"
          width={leaf.size}
          height={leaf.size}
          style={{
            position: 'absolute',
            top: leaf.top,
            bottom: leaf.bottom,
            left: leaf.left,
            right: leaf.right,
            opacity: leaf.opacity,
            animationDelay: leaf.delay,
          }}
          className={`${leaf.anim} ${index >= 3 ? 'hidden md:block' : ''}`}
          fill="none"
        >
          <path
            d="M12 52C14 28 30 12 54 10C52 34 36 50 12 52Z"
            fill="url(#leafGrad)"
          />
          <path
            d="M14 50C26 36 38 24 52 12"
            stroke="#164D38"
            strokeOpacity="0.28"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="leafGrad" x1="12" y1="52" x2="54" y2="10" gradientUnits="userSpaceOnUse">
              <stop stopColor="#819B70" />
              <stop offset="1" stopColor="#C7D9B5" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </div>
  )
}
