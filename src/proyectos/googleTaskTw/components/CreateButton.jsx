export default function CreateButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-3 rounded-full text-sm font-medium transition bg-neutral-800 text-white hover:bg-neutral-700 shadow-sm"
    >
      <span className="material-symbols-outlined text-[24px]">add</span>
      <span>Crear</span>
    </button>
  )
}
