function Button({
  children,
  type = 'button',
  variant = 'primary',
  size,
  onClick,
  disabled = false,
  className = '',
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${size ? `btn-${size}` : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button