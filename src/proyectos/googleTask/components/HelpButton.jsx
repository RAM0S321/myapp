import IconButton from "./IconButton"

function MaterialIcon({ name, size = 22 }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{ fontSize: size, lineHeight: 0 }}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}

function HelpButton({ onClick }) {
  return (
    <IconButton
      title="Ayuda"
      ariaLabel="Abrir ayuda o documentación"
      onClick={onClick}
      variant="ghost"
    >
      <MaterialIcon name="help" />
    </IconButton>
  )
}

export default HelpButton
