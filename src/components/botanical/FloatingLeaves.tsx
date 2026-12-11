'use client'

interface FloatingLeavesProps {
  density?: 'hero' | 'section' | 'minimal'
}

const LEAVES = [
  { id: 1, top: '4%', left: '2%', size: 42, anim: 'animate-leaf-slow', delay: '0s', opacity: 0.55 },
  { id: 2, top: '3%', right: '2%', size: 44, anim: 'animate-leaf-reverse', delay: '2s', opacity: 0.5 },
  { id: 3, bottom: '6%', left: '2%', size: 36, anim: 'animate-leaf-reverse', delay: '4s', opacity: 0.45 },
  { id: 4, bottom: '10%', right: '6%', size: 50, anim: 'animate-leaf-slow', delay: '1s', opacity: 0.56 },
  { id: 5, top: '26%', left: '46%', size: 32, anim: 'animate-leaf-slow', delay: '3s', opacity: 0.42 },
  { id: 6, bottom: '18%', right: '26%', size: 36, anim: 'animate-leaf-reverse', delay: '5s', opacity: 0.44 },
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
            d="M10 54C12 28 29 11 56 9C53 35 37 51 10 54Z"
            fill={`url(#leafGrad-${leaf.id})`}
          />
          <path
            d="M12 52C26 36 39 23 54 11"
            stroke="var(--color-primary)"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M27 36C27 29 29 24 34 20M34 29C40 28 45 25 48 21"
            stroke="var(--color-primary)"
            strokeOpacity="0.2"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`leafGrad-${leaf.id}`} x1="10" y1="54" x2="56" y2="9" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--leaf-1)" />
              <stop offset="0.55" stopColor="var(--leaf-2)" />
              <stop offset="1" stopColor="var(--wave-1)" />
            </linearGradient>
          </defs>
        </svg>
      ))}
    </div>
  )
}
