import Link from 'next/link'
import { cn } from '@/lib/utils'

interface BrandWordmarkProps {
  variant?: 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  className?: string
}

export function BrandWordmark({
  variant = 'dark',
  size = 'md',
  href = '/',
  className,
}: BrandWordmarkProps) {
  const titleSize =
    size === 'lg'
      ? 'text-[30px] md:text-[36px] lg:text-[42px]'
      : size === 'sm'
      ? 'text-[24px] md:text-[27px]'
      : 'text-[27px] md:text-[32px] lg:text-[38px]'

  const subtitleSize =
    size === 'sm' ? 'text-[8.5px] md:text-[9px]' : 'text-[9px] md:text-[10px] lg:text-[11px]'

  const content = (
    <span className={cn('inline-flex flex-col leading-none select-none', className)}>
      <span
        className={cn(
          'font-brand font-bold tracking-[-0.8px] leading-[0.98]',
          titleSize,
          variant === 'light' ? 'text-ivory' : 'text-primary-deep'
        )}
      >
        Dr. Srihari&rsquo;s
      </span>
      <span
        className={cn(
          'font-body font-bold uppercase tracking-[2px] mt-1',
          subtitleSize,
          variant === 'light' ? 'text-fresh-sage/90' : 'text-muted'
        )}
      >
        HOMEOPATHY &amp; WELLNESS
      </span>
    </span>
  )

  if (!href) return content

  return (
    <Link href={href} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
      {content}
    </Link>
  )
}
