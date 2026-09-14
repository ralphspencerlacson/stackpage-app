export default function ArrowIcon({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ verticalAlign: 'middle', flexShrink: 0, transform: direction === 'left' ? 'rotate(180deg)' : undefined }}
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}
