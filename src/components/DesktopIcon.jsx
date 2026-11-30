import * as Icons from "react-icons/fi";

export default function DesktopIcon({app, onOpen}) {
  const IconComponent = Icons[app.icon] || Icons.FiFile;

  return (
    <button
      onDoubleClick={() => onOpen(app.id)}
      onClick={() => {
        // Di mobile, single click langsung buka
        if (window.innerWidth < 768) onOpen(app.id);
      }}
      className="group flex flex-col items-center gap-1.5 p-2 rounded-lg w-20 hover:bg-white/10 active:bg-white/20 transition-colors select-none"
    >
      <div
        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center shadow-lg shadow-black/30 group-hover:scale-105 transition-transform`}
      >
        <IconComponent size={24} className="text-white" />
      </div>
      <span className="text-[11px] text-white text-center leading-tight drop-shadow-md line-clamp-2">
        {app.name}
      </span>
    </button>
  );
}
