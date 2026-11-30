import {useEffect, useState} from "react";
import * as Icons from "react-icons/fi";
import {apps} from "../data/portfolioData";

export default function Taskbar({
  openWindows,
  minimizedWindows,
  activeWindowId,
  onToggleStart,
  onTaskbarClick,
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

  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 glass border-t border-white/10 flex items-center px-2 gap-1 z-[90]">
      {/* Start button */}
      <button
        onClick={onToggleStart}
        className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition"
        title="Start"
      >
        <div className="grid grid-cols-2 gap-0.5">
          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-sm" />
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-sm" />
          <div className="w-1.5 h-1.5 bg-purple-500 rounded-sm" />
          <div className="w-1.5 h-1.5 bg-pink-500 rounded-sm" />
        </div>
      </button>

      <div className="w-px h-8 bg-white/10 mx-1" />

      {/* Open windows */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto">
        {openWindows.map((winId) => {
          const app = apps.find((a) => a.id === winId);
          if (!app) return null;
          const Icon = Icons[app.icon] || Icons.FiFile;
          const isActive =
            activeWindowId === winId && !minimizedWindows.includes(winId);
          const isMinimized = minimizedWindows.includes(winId);

          return (
            <button
              key={winId}
              onClick={() => onTaskbarClick(winId)}
              className={`flex items-center gap-2 px-3 h-10 rounded-lg transition max-w-[180px] ${
                isActive
                  ? "bg-white/20 border-b-2 border-cyan-400"
                  : "bg-white/5 hover:bg-white/10"
              } ${isMinimized ? "opacity-60" : ""}`}
              title={app.title}
            >
              <Icon size={16} className="text-white shrink-0" />
              <span className="text-white/90 text-xs truncate">{app.name}</span>
            </button>
          );
        })}
      </div>

      {/* Clock */}
      <div className="px-3 h-10 flex flex-col items-end justify-center rounded-lg hover:bg-white/10 transition cursor-default">
        <span className="text-white text-xs font-medium">
          {formatTime(time)}
        </span>
        <span className="text-white/60 text-[10px]">{formatDate(time)}</span>
      </div>
    </div>
  );
}
