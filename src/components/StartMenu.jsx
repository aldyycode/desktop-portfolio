import * as Icons from "react-icons/fi";
import {apps, profile} from "../data/portfolioData";

export default function StartMenu({isOpen, onOpenApp, onClose}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[100]" onClick={onClose} />

      {/* Menu */}
      <div className="absolute bottom-16 left-2 z-[101] w-80 glass rounded-xl border border-white/10 shadow-window animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-10 h-10 rounded-full bg-white/10"
          />
          <div>
            <p className="text-white font-medium text-sm">{profile.name}</p>
            <p className="text-white/50 text-xs">{profile.role}</p>
          </div>
        </div>

        {/* App list */}
        <div className="p-2 max-h-80 overflow-y-auto">
          <p className="text-white/40 text-xs px-3 py-2 font-semibold uppercase tracking-wider">
            Applications
          </p>
          {apps.map((app) => {
            const Icon = Icons[app.icon] || Icons.FiFile;
            return (
              <button
                key={app.id}
                onClick={() => {
                  onOpenApp(app.id);
                  onClose();
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition text-left"
              >
                <div
                  className={`w-8 h-8 rounded-lg bg-gradient-to-br ${app.color} flex items-center justify-center`}
                >
                  <Icon size={16} className="text-white" />
                </div>
                <span className="text-white/90 text-sm">{app.name}</span>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-white/10 text-center">
          <p className="text-white/30 text-[10px]">
            Portfolio OS v1.0 · Built with React
          </p>
        </div>
      </div>
    </>
  );
}
