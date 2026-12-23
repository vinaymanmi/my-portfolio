/**
 * Clean interactive action button/link wrapper with consistent styling.
 */
export function MagneticAction({ as = 'button', className = '', children, ...props }) {
  const Tag = as
  return (
    <Tag className={className} {...props}>
      {children}
    </Tag>
  )
}

/**
 * Refined obsidian glass container with calm, professional hover elevation.
 */
export function HoloTiltCard({ className = '', children, tilt, onMouseEnter, ...props }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      className={`holo-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
