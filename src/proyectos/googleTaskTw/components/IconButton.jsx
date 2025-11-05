export default function IconButton({
  title,
  ariaLabel,
  onClick,
  className = "",
  children,
  ...rest
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={ariaLabel || title}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-lg p-2 text-white transition
                  hover:bg-neutral-800 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-0 ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
