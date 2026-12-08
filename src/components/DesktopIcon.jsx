export default function DesktopIcon({app, onOpen, viewMode = "medium"}) {
  const sizeClass =
    {
      large: "w-32",
      medium: "w-28",
      small: "w-20",
      list: "w-full flex-row gap-3 px-3 py-2",
    }[viewMode] || "w-28";

  const folderClass =
    {
      large: "w-20 h-16",
      medium: "w-16 h-12",
      small: "w-12 h-9",
      list: "w-8 h-6",
    }[viewMode] || "w-16 h-12";

  return (
    <button
      onDoubleClick={() => onOpen(app.id)}
      onClick={() => onOpen(app.id)}
      className={`group flex ${
        viewMode === "list" ? "flex-row items-center" : "flex-col"
      } items-center justify-center gap-2 p-2 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all select-none ${sizeClass} focus:outline-none`}
    >
      <div
        className={`relative ${folderClass} bg-gradient-to-b from-yellow-300 to-amber-500 rounded-md shadow-lg shadow-black/30 group-hover:-translate-y-1 transition-transform`}
      >
        <div className="absolute -top-2 left-0 w-1/2 h-3 bg-yellow-400 rounded-t-md" />
        <div className="absolute inset-0 border-t border-white/40 rounded-md rounded-tl-none opacity-50" />
      </div>
      <span
        className={`text-xs text-white text-center font-medium drop-shadow-md leading-tight ${viewMode === "list" ? "text-left" : ""}`}
      >
        {app.name}
      </span>
    </button>
  );
}
