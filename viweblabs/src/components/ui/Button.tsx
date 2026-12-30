import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const variants = {
  lime: 'bg-lime text-ink hover:brightness-95',
  outline: 'border border-line text-paper hover:border-lime',
  dark: 'bg-ink text-paper hover:bg-panel-raised',
}

const sizes = {
  sm: 'h-11 px-[17px] text-[14px]',
  md: 'h-[46px] px-[18px] text-[14px]',
  lg: 'h-12 px-[19px] text-[15px]',
}

interface CommonProps {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  )

export function Button({ variant = 'lime', size = 'md', className = '', children, ...props }: ButtonProps) {
  const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md font-semibold whitespace-nowrap transition ${variants[variant]} ${sizes[size]} ${className}`

  if (props.href !== undefined) {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
