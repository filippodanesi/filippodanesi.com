// The 16-ray asterisk from icon.svg, without the circle behind it.
const angles = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5]

export default function Asterisk({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="14 14 72 72" fill={color} aria-hidden="true">
      {angles.map((angle) => (
        <rect key={angle} x="48.2" y="14" width="3.6" height="72" transform={`rotate(${angle} 50 50)`} />
      ))}
    </svg>
  )
}
