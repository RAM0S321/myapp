import SidebarItem from "./SideBarItem"

export default function NavSection({ activeItem, onSelectItem }) {
  return (
    <div className="flex flex-col gap-1">
      <SidebarItem
        icon="check_circle"
        label="Todas las tareas"
        active={activeItem === "all"}
        onClick={() => onSelectItem("all")}
      />
      <SidebarItem
        icon="star"
        label="Destacadas"
        active={activeItem === "starred"}
        onClick={() => onSelectItem("starred")}
      />
    </div>
  )
}
