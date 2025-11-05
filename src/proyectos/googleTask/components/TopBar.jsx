import MenuButton from "./MenuButton"
import MyTasksButton from "./MyTasksButton"
import HelpButton from "./HelpButton"

function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <MenuButton onClick={() => console.log("Abrir sidebar")} />
        <MyTasksButton to="/" />
      </div>

      <div className="topbar-right">
        <HelpButton onClick={() => console.log("Abrir ayuda")} />
      </div>
    </header>
  )
}

export default TopBar
