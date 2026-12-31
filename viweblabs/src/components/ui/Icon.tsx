import type { ReactNode } from 'react'

const icons = {
  linkedin: <path d="M5 9.5V20M5 4.5v.01M10.5 20V9.5m0 4.5c0-6 9-6.5 9 0v6" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.3 6.7v.01" />
    </>
  ),
  x: <path d="M4 4h4.5L20 20h-4.5L4 4Zm16 0-6.8 7.4M4 20l6.8-7.4" />,
  facebook: <path d="M14 21v-7.5h3l.5-3.5H14V8c0-1.2.6-2 2.2-2H18V3h-2.6C12.2 3 10.5 4.8 10.5 7.7V10H8v3.5h2.5V21" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
} satisfies Record<string, ReactNode>

export function Icon({ name, className = 'size-[18px]' }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {icons[name]}
    </svg>
  )
}
