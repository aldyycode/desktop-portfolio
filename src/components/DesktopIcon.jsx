export default function DesktopIcon({app, onOpen, viewMode = "medium"}) {
  // Ukuran tombol (wrapper)
  const sizeClass =
    {
      large: "w-32",
      medium: "w-28",
      small: "w-24", // sebelumnya w-20 → terlalu sempit untuk "My Projects"
    }[viewMode] || "w-28";

  // Ukuran bentuk folder
  const folderClass =
    {
      large: "w-20 h-16",
      medium: "w-16 h-12",
      small: "w-14 h-10", // sebelumnya w-12 h-9 → terlalu kecil
    }[viewMode] || "w-16 h-12";

  // Ukuran teks
  const textClass =
    {
      large: "text-sm",
      medium: "text-xs",
      small: "text-[11px]", // tetap kecil, tapi tidak terlalu mungil
    }[viewMode] || "text-xs";

  return (
    <button
      onDoubleClick={() => onOpen(app.id)}
      onClick={() => onOpen(app.id)}
      className={`group flex flex-col items-center justify-center gap-2 p-2 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all select-none ${sizeClass} focus:outline-none`}
    >
      {/* Bentuk Folder */}
      <div
        className={`relative ${folderClass} bg-gradient-to-b from-yellow-300 to-amber-500 rounded-md shadow-lg shadow-black/30 group-hover:-translate-y-1 transition-transform`}
      >
        {/* Lid Folder */}
        <div className="absolute -top-2 left-0 w-1/2 h-2.5 bg-yellow-400 rounded-t-md" />
        {/* Efek Lipatan */}
        <div className="absolute inset-0 border-t border-white/40 rounded-md rounded-tl-none opacity-50" />
      </div>

      {/* Judul Folder */}
      <span
        className={`${textClass} text-white text-center font-medium drop-shadow-md leading-tight break-words`}
      >
        {app.name}
      </span>
    </button>
  );
}
