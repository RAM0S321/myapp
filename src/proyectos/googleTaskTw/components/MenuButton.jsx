import IconButton from "./IconButton"
import MaterialIcon from "./MaterialIcon"

export default function MenuButton({ onClick }) {
  return (
    <IconButton title="Abrir menú" ariaLabel="Abrir menú" onClick={onClick}>
      <MaterialIcon name="menu" />
    </IconButton>
  )
}
