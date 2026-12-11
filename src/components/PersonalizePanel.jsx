import {useState} from "react";
import {FiSliders, FiX, FiCheck, FiRotateCcw} from "react-icons/fi";

const WALLPAPERS = [
  {
    id: "default",
    name: "Windows 11",
    gradient: "from-blue-900 via-slate-900 to-black",
    blobs: ["bg-blue-500/30", "bg-purple-500/20"],
  },
  {
    id: "sunset",
    name: "Sunset",
    gradient: "from-orange-900 via-rose-900 to-purple-950",
    blobs: ["bg-orange-500/30", "bg-pink-500/20"],
  },
  {
    id: "forest",
    name: "Forest",
    gradient: "from-emerald-900 via-teal-900 to-slate-950",
    blobs: ["bg-emerald-500/30", "bg-cyan-500/20"],
  },
  {
    id: "mono",
    name: "Monochrome",
    gradient: "from-slate-800 via-slate-900 to-black",
    blobs: ["bg-white/10", "bg-white/5"],
  },
];

export default function PersonalizePanel({
  onClose,
  currentWallpaper,
  setCurrentWallpaper,
  onResetLayout,
}) {
  const [selected, setSelected] = useState(currentWallpaper);

  const apply = () => {
    setCurrentWallpaper(selected);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-[90vw] max-w-lg glass rounded-xl border border-white/15 shadow-window overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <FiSliders size={18} className="text-cyan-400" />
            <h2 className="font-semibold">Personalize</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 text-white/70"
          >
            <FiX size={18} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs text-white/50 mb-2">Pilih Wallpaper</p>
            <div className="grid grid-cols-2 gap-3">
              {WALLPAPERS.map((wp) => (
                <button
                  key={wp.id}
                  onClick={() => setSelected(wp.id)}
                  className={`relative h-24 rounded-lg overflow-hidden border-2 transition ${
                    selected === wp.id
                      ? "border-cyan-400"
                      : "border-transparent hover:border-white/30"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${wp.gradient}`}
                  />
                  <div
                    className={`absolute -top-4 -left-4 w-16 h-16 rounded-full blur-2xl ${wp.blobs[0]}`}
                  />
                  <div
                    className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full blur-2xl ${wp.blobs[1]}`}
                  />
                  <span className="absolute bottom-1.5 left-2 text-[11px] text-white/80 font-medium drop-shadow">
                    {wp.name}
                  </span>
                  {selected === wp.id && (
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-cyan-500 rounded-full flex items-center justify-center">
                      <FiCheck size={12} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Layout */}
          <div className="pt-3 border-t border-white/10">
            <button
              onClick={() => {
                onResetLayout();
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-sm transition"
            >
              <FiRotateCcw size={14} /> Reset Folder Layout
            </button>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-4 py-3 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-white/70 hover:bg-white/10 text-sm"
          >
            Batal
          </button>
          <button
            onClick={apply}
            className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white text-sm font-medium"
          >
            Terapkan
          </button>
        </div>
      </div>
    </div>
  );
}
