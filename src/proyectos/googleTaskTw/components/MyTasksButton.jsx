import { Link } from "react-router-dom"
import MaterialIcon from "./MaterialIcon"

export default function MyTasksButton({ to = "/" }) {
  const modelo =
    "inline-flex items-center gap-2 h-9 px-2 rounded-lg text-white transition hover:bg-neutral-800 ffocus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-0"

  return (
    <Link
      to={to}
      className={modelo}
      title="Ir al inicio"
      aria-label="Ir al inicio"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <MaterialIcon name="task_alt" className="text-blue-400" />
      <span className="font-semibold">Tareas</span>
    </Link>
  )
}
