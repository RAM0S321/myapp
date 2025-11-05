import IconButton from "./IconButton"
import MaterialIcon from "./MaterialIcon"

export default function HelpButton({ onClick, className }) {
  return (
    <IconButton
      title="Ayuda"
      ariaLabel="Abrir ayuda"
      onClick={onClick}
      className={className}
    >
      <MaterialIcon name="help" />
    </IconButton>
  )
}
