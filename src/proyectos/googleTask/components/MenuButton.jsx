import IconButton from "./IconButton"

function MaterialIcon({ name, size = 22 }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{ fontSize: size, lineHeight: 0 }}
    >
      {name}
    </span>
  )
}

function MenuButton({ onClick }) {
  return (
    <IconButton
      title="Abrir menú"
      ariaLabel="Abrir menú lateral"
      onClick={onClick}
      variant="ghost"
    >
      <MaterialIcon name="menu" />
    </IconButton>
  )
}

export default MenuButton
