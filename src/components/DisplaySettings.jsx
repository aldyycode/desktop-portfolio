import {FiMonitor, FiX} from "react-icons/fi";

export default function DisplaySettings({onClose}) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="w-[90vw] max-w-md glass rounded-xl border border-white/15 shadow-window overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2 text-white">
            <FiMonitor size={18} className="text-cyan-400" />
            <h2 className="font-semibold">Display Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 text-white/70"
          >
            <FiX size={18} />
          </button>
        </div>
        <div className="p-5 text-white/80 text-sm space-y-4">
          <div>
            <label className="block text-xs text-white/50 mb-1.5">
              Resolution
            </label>
            <select className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-cyan-400/60">
              <option>
                {window.screen.width} × {window.screen.height} (Native)
              </option>
              <option>1920 × 1080</option>
              <option>1366 × 768</option>
              <option>1280 × 720</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1.5">Scale</label>
            <input
              type="range"
              min="100"
              max="200"
              step="25"
              defaultValue="100"
              className="w-full accent-cyan-400"
            />
            <div className="flex justify-between text-xs text-white/40 mt-1">
              <span>100%</span>
              <span>150%</span>
              <span>200%</span>
            </div>
          </div>
          <p className="text-xs text-white/40 italic">
            * Pengaturan ini hanya simulasi visual. Untuk pengaturan nyata,
            gunakan OS Anda.
          </p>
        </div>
      </div>
    </div>
  );
}
