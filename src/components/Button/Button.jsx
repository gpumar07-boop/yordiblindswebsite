import React from 'react'
import './Button.css'

/**
 * Reusable Button component.
 *
 * Props:
 *   children  – button label
 *   variant   – 'primary' | 'secondary' | 'outline'  (default: 'primary')
 *   href      – if provided, renders as an <a> tag
 *   onClick   – click handler
 *   ...rest   – any other HTML button / anchor attributes
 */
function Button({ children, variant = 'primary', href, onClick, ...rest }) {
  const className = `btn btn--${variant}`

  if (href) {
    return (
      <a href={href} className={className} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}

export default Button
