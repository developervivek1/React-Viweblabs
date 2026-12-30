import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
}

/** 1248px content column with 96px gutters at the 1440px design width. */
export function Container({ children, className = '' }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-24 ${className}`}>{children}</div>
}
