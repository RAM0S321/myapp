export default function SideBarItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-3 py-2 rounded-full text-sm font-medium transition
        ${
          active
            ? "bg-blue-600 text-white"
            : "text-neutral-300 hover:bg-neutral-800"
        }`}
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
      <span>{label}</span>
    </button>
  )
}
