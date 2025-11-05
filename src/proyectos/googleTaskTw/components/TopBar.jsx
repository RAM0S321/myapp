import MenuButton from "./MenuButton"
import MyTasksButton from "./MyTasksButton"
import HelpButton from "./HelpButton"

export default function TopBar({ onToggleSidebar }) {
  return (
    <header className="flex items-center justify-between bg-neutral-900 border-b border-neutral-800 px-4 py-2 h-14 text-white">
      {/* IZQUIERDA */}
      <div className="flex items-center gap-2">
        <MenuButton onClick={onToggleSidebar} />
        <MyTasksButton to="/" />
      </div>

      {/* DERECHA */}
      <div className="flex items-center gap-2">
        <HelpButton onClick={() => console.log("abrir ayuda")} />
      </div>
    </header>
  )
}
