import CreateButton from "./CreateButton"
import NavSection from "./NavSection"
import ListSection from "./ListSection"

export default function SlideBar({
  isOpen = true,
  onSelectItem,
  activeItem,
  lists = [],
}) {
  return (
    <aside
      className={`hidden md:block transition-transform duration-200 bg-neutral-900 border-r border-neutral-800 w-64 px-2 py-4
                  ${isOpen ? "translate-x-0" : "-translate-x-64"}`}
      aria-label="Barra lateral de navegación"
    >
      {/* Create Button */}
      <div className="mb-6 px-2">
        <CreateButton />
      </div>

      {/* Navigation Items */}
      <nav className="mb-4" aria-label="Sección principal">
        <NavSection activeItem={activeItem} onSelectItem={onSelectItem} />
      </nav>

      {/* Divider */}
      <hr className="my-4 border-neutral-800" />

      {/* Lists Section */}
      <ListSection
        lists={lists}
        activeItem={activeItem}
        onSelectItem={onSelectItem}
      />
    </aside>
  )
}
