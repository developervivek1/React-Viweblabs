import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Arrow } from './Arrow'

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
}

export function TextLink({ children, className = '', ...props }: TextLinkProps) {
  return (
    <a className={`inline-flex items-center gap-[9px] font-semibold hover:underline ${className}`} {...props}>
      {children}
      <Arrow />
    </a>
  )
}
