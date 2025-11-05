import { useState } from "react"
import SidebarItem from "./SideBarItem"

export default function ListSection({ lists, activeItem, onSelectItem }) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full px-3 py-2 text-sm font-semibold text-neutral-400 hover:text-neutral-200 transition"
      >
        <span>Listas</span>
        <span
          className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${
            isExpanded ? "" : "-rotate-90"
          }`}
        >
          expand_more
        </span>
      </button>

      {isExpanded && (
        <div className="mt-1 flex flex-col gap-1">
          {lists.map((list) => (
            <SidebarItem
              key={list.id}
              icon="checklist"
              label={list.name}
              active={activeItem === list.id}
              onClick={() => onSelectItem(list.id)}
            />
          ))}

          <button className="flex items-center gap-3 w-full px-3 py-2 rounded-full text-sm font-medium text-neutral-300 hover:bg-neutral-800 transition">
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>Crear lista</span>
          </button>
        </div>
      )}
    </div>
  )
}
