import { Link } from "react-router-dom"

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

function MyTasksButton({ to = "/" }) {
  return (
    <Link
      to={to}
      className="brand-btn"
      title="Ir al inicio"
      aria-label="Ir al inicio"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <MaterialIcon name="task_alt" />
      <span className="brand-text">Tareas</span>
    </Link>
  )
}

export default MyTasksButton
