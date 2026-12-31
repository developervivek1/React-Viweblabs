const paths = {
  'up-right': 'M1.5 8.5 8.5 1.5M2.8 1.5h5.7v5.7',
  down: 'M5 .8v8M1.5 5.6 5 9.1l3.5-3.5',
  left: 'M9.2 5h-8M4.4 1.5.9 5l3.5 3.5',
  right: 'M.8 5h8M5.6 1.5 9.1 5 5.6 8.5',
}

interface ArrowProps {
  direction?: keyof typeof paths
  className?: string
}

export function Arrow({ direction = 'up-right', className = '' }: ArrowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`size-2.5 shrink-0 ${className}`}
    >
      <path d={paths[direction]} />
    </svg>
  )
}
