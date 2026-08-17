type IconProps = {
  className?: string
  strokeWidth?: number
}

export function CloudophileCloudIcon({ className, strokeWidth = 1.7 }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 34 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11.6 6.55H8.45C5.2 6.55 2.85 9.05 2.85 12.25c0 3.2 2.35 5.7 5.6 5.7h3.15" />
      <path d="M14.35 6.55c1.05-2.15 3.2-3.45 5.45-2.95 1.75-1.55 4.55-1.35 6.05.55 2.85.05 5.4 2.45 5.4 5.45 1.35.95 1.8 3.15.55 5.1-.45 1.7-2.15 3.05-4.25 3.05H14.35" />
    </svg>
  )
}
