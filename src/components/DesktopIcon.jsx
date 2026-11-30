export default function DesktopIcon({app, onOpen}) {
  return (
    <button
      onDoubleClick={() => onOpen(app.id)}
      onClick={() => onOpen(app.id)} // Single click untuk mobile
      className="group flex flex-col items-center justify-center gap-2 p-2 rounded-xl hover:bg-white/10 active:bg-white/20 transition-all select-none w-28 focus:outline-none"
    >
      {/* Bentuk Folder */}
      <div className="relative w-16 h-12 bg-gradient-to-b from-yellow-300 to-amber-500 rounded-md shadow-lg shadow-black/30 group-hover:-translate-y-1 transition-transform">
        {/* Lid Folder */}
        <div className="absolute -top-2 left-0 w-8 h-3 bg-yellow-400 rounded-t-md" />
        {/* Efek Lipatan */}
        <div className="absolute inset-0 border-t border-white/40 rounded-md rounded-tl-none opacity-50" />
      </div>

      {/* Judul Folder */}
      <span className="text-xs text-white text-center font-medium drop-shadow-md leading-tight">
        {app.name}
      </span>
    </button>
  );
}
