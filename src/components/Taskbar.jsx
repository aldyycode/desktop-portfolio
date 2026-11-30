import {useEffect, useState} from "react";
import * as Icons from "react-icons/fi";
import {FaShareNodes} from "react-icons/fa6";
import {taskbarApps, desktopApps} from "../data/portfolioData";

export default function Taskbar({
  openWindows,
  minimizedWindows,
  activeWindowId,
  onToggleStart,
  onTaskbarClick,
  onOpenApp,
}) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("id-ID", {hour: "2-digit", minute: "2-digit"});
  const formatDate = (date) =>
    date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  // Gabungkan semua aplikasi untuk dicari ikonnya
  const allApps = [...desktopApps, ...taskbarApps];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 glass border-t border-white/10 flex items-center justify-between px-4 z-[90]">
      {/* Kiri: Kosongkan untuk visual yang lega */}
      <div className="w-1/4 flex items-center"></div>

      {/* Tengah: Start Button + Social Icons + Open Windows */}
      <div className="flex-1 flex items-center justify-center gap-3">
        {/* Tombol Start (Logo Windows) */}
        <button
          onClick={onToggleStart}
          className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition group"
          title="Start"
        >
          <div className="grid grid-cols-2 gap-[3px] transform group-hover:scale-110 transition-transform">
            <div className="w-2.5 h-2.5 bg-blue-400 rounded-sm" />
            <div className="w-2.5 h-2.5 bg-blue-500 rounded-sm" />
            <div className="w-2.5 h-2.5 bg-blue-600 rounded-sm" />
            <div className="w-2.5 h-2.5 bg-blue-700 rounded-sm" />
          </div>
        </button>

        <div className="w-px h-6 bg-white/20 mx-1" />

        {/* Ikon Sosmed di Taskbar */}
        {taskbarApps.map((app) => {
          const Icon =
            app.icon === "FaShareNodes" ? FaShareNodes : Icons[app.icon];
          return (
            <button
              key={app.id}
              onClick={() => onOpenApp(app.id)}
              className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition"
              title={app.name}
            >
              <Icon size={20} />
            </button>
          );
        })}

        <div className="w-px h-6 bg-white/20 mx-1" />

        {/* Jendela yang sedang terbuka (Tampil sebagai ikon kecil) */}
        {openWindows.map((winId) => {
          const app = allApps.find((a) => a.id === winId);
          if (!app) return null;
          const Icon =
            app.icon === "FaShareNodes"
              ? FaShareNodes
              : Icons[app.icon] || Icons.FiFile;
          const isActive =
            activeWindowId === winId && !minimizedWindows.includes(winId);

          return (
            <button
              key={winId}
              onClick={() => onTaskbarClick(winId)}
              className={`relative h-10 w-10 flex items-center justify-center rounded-lg transition ${isActive ? "bg-white/20" : "hover:bg-white/10"} ${minimizedWindows.includes(winId) ? "opacity-50" : ""}`}
            >
              <Icon size={18} className="text-white" />
              {isActive && (
                <div className="absolute bottom-1 w-4 h-0.5 bg-cyan-400 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Kanan: Jam & Tanggal */}
      <div className="w-1/4 flex items-center justify-end">
        <div className="px-3 h-10 flex flex-col items-end justify-center rounded-lg hover:bg-white/10 transition cursor-default">
          <span className="text-white text-xs font-medium">
            {formatTime(time)}
          </span>
          <span className="text-white/60 text-[10px]">{formatDate(time)}</span>
        </div>
      </div>
    </div>
  );
}
