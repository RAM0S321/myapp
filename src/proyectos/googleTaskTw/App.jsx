import React, { useState } from "react"
import TopBar from "./components/TopBar"
import SlideBar from "./components/SlideBar"
import MainBar from "./components/MainBar"

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [activeItem, setActiveItem] = useState("all")
  const lists = [{ id: "inbox", name: "Mis tareas" }] // ejemplo

  return (
    <div className="flex flex-col h-screen bg-neutral-900 text-white">
      <TopBar onToggleSidebar={() => setIsSidebarOpen((v) => !v)} />

      <div className="flex flex-1 overflow-hidden">
        {/* SlideBar: hidden en móvil (hidden md:block), visible en desktop y controlable por isSidebarOpen */}
        <SlideBar
          isOpen={isSidebarOpen}
          activeItem={activeItem}
          onSelectItem={(id) => setActiveItem(id)}
          lists={lists}
        />

        {/* main: en md reserva espacio cuando la sidebar está abierta */}
        <main
          className={`flex-1 overflow-auto ${
            isSidebarOpen ? "md:ml-64" : "md:ml-0"
          }`}
        >
          <MainBar />
        </main>
      </div>
    </div>
  )
}
