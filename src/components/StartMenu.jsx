import * as Icons from "react-icons/fi";
import {FaShareNodes} from "react-icons/fa6";
import {desktopApps, taskbarApps, profile} from "../data/portfolioData";

export default function StartMenu({isOpen, onOpenApp, onClose}) {
  if (!isOpen) return null;

  const allApps = [...desktopApps, ...taskbarApps];

  return (
    <>
      {/* Lapisan transparan untuk menangkap klik di luar menu */}
      <div className="fixed inset-0 z-[99]" onClick={onClose} />

      {/* Start Menu Container */}
      <div
        className="fixed bottom-16 left-1/2 z-[100] w-[90vw] max-w-[600px] 
                   bg-slate-800/80 backdrop-blur-2xl border border-white/10 
                   rounded-2xl shadow-2xl overflow-hidden animate-start-menu-pop"
      >
        {/* Header: Profil & Search */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="w-10 h-10 rounded-full bg-white/10 ring-2 ring-blue-500/50"
            />
            <div>
              <p className="text-white font-semibold text-sm">{profile.name}</p>
              <p className="text-white/50 text-xs">{profile.role}</p>
            </div>
          </div>

          {/* Search Bar (Dekoratif) */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/30 border border-white/5">
            <Icons.FiSearch size={16} className="text-white/40" />
            <span className="text-white/30 text-xs">Search apps...</span>
          </div>
        </div>

        {/* Pinned Apps (Grid seperti Windows 11) */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <p className="text-white/80 text-xs font-semibold">Pinned</p>
            <button className="text-[10px] text-white/50 hover:text-white px-2 py-1 rounded bg-white/5 hover:bg-white/10 transition">
              All apps
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {allApps.map((app) => {
              // Cek apakah ikon berasal dari FA6 atau FI
              const Icon =
                app.icon === "FaShareNodes"
                  ? FaShareNodes
                  : Icons[app.icon] || Icons.FiFile;

              return (
                <button
                  key={app.id}
                  onClick={() => {
                    onOpenApp(app.id);
                    onClose();
                  }}
                  className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl hover:bg-white/10 transition-all group active:scale-95"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors shadow-sm">
                    <Icon size={20} className="text-white" />
                  </div>
                  <span className="text-white/70 text-[10px] text-center leading-tight line-clamp-2">
                    {app.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer: User & Power */}
        <div className="px-4 py-3 border-t border-white/5 bg-black/20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-white/5 px-2 py-1 rounded transition">
            <img
              src={profile.avatar}
              alt="user"
              className="w-6 h-6 rounded-full bg-white/10"
            />
            <span className="text-white/80 text-xs font-medium">
              {profile.name}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition"
            title="Power"
          >
            <Icons.FiPower size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
