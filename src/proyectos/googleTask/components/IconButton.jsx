import clsx from "clsx"

export default function IconButton({
  title, // texto que aparece al pasar el mouse
  ariaLabel, // texto accesible para lectores de pantalla
  onClick, // función al hacer clic
  size = 36, // tamaño (ancho y alto)
  variant = "ghost", // estilo base: "ghost" | "primary" | "danger"
  className = "", // clases extra opcionales (para animaciones, etc.)
  children, // el icono que renderiza dentro
  ...rest // props adicionales (por si quieres pasar más cosas)
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={ariaLabel || title}
      onClick={onClick}
      className={clsx("icon-btn", `icon-btn--${variant}`, className)}
      style={{ width: size, height: size }}
      {...rest}
    >
      {children}
    </button>
  )
}
