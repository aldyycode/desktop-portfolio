import {useState, useCallback, useEffect} from "react";
import Window from "./components/Window";
import Taskbar from "./components/Taskbar";
import DesktopIcon from "./components/DesktopIcon";
import StartMenu from "./components/StartMenu";
import ContextMenu from "./components/ContextMenu";
import DisplaySettings from "./components/DisplaySettings";
import PersonalizePanel from "./components/PersonalizePanel";
import AboutApp from "./apps/AboutApp";
import ProjectsApp from "./apps/ProjectsApp";
import SocialsApp from "./apps/SocialsApp";
import ContactApp from "./apps/ContactApp";
import ResumeApp from "./apps/ResumeApp";
import {desktopApps, taskbarApps} from "./data/portfolioData";
import * as Icons from "react-icons/fi";
import {FaShareNodes} from "react-icons/fa6";

const APP_COMPONENTS = {
  about: AboutApp,
  projects: ProjectsApp,
  socials: SocialsApp,
  contact: ContactApp,
  resume: ResumeApp,
};

const WALLPAPER_MAP = {
  default: {
    gradient:
      "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black",
    blobs: [
      "bg-blue-500/30 top-0 left-1/4",
      "bg-purple-500/20 bottom-0 right-1/4",
    ],
  },
  sunset: {
    gradient:
      "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-900 via-rose-900 to-purple-950",
    blobs: [
      "bg-orange-500/30 top-0 left-1/4",
      "bg-pink-500/20 bottom-0 right-1/4",
    ],
  },
  forest: {
    gradient:
      "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900 via-teal-900 to-slate-950",
    blobs: [
      "bg-emerald-500/30 top-0 left-1/4",
      "bg-cyan-500/20 bottom-0 right-1/4",
    ],
  },
  mono: {
    gradient:
      "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black",
    blobs: ["bg-white/10 top-0 left-1/4", "bg-white/5 bottom-0 right-1/4"],
  },
};

export default function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [maximizedWindows, setMaximizedWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zOrder, setZOrder] = useState([]);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // Context menu & pengaturan
  const [contextMenu, setContextMenu] = useState(null);
  const [viewMode, setViewMode] = useState("medium");
  const [wallpaper, setWallpaper] = useState("default");
  const [showDisplaySettings, setShowDisplaySettings] = useState(false);
  const [showPersonalize, setShowPersonalize] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const allApps = [...desktopApps, ...taskbarApps];

  const handleDesktopContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({x: e.clientX, y: e.clientY});
  };

  // Tutup context menu saat window di-resize (mencegah posisi aneh)
  useEffect(() => {
    const onResize = () => setContextMenu(null);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // === Manajemen jendela (tetap sama) ===
  const openApp = useCallback((appId) => {
    setOpenWindows((prev) => (prev.includes(appId) ? prev : [...prev, appId]));
    setMinimizedWindows((prev) => prev.filter((id) => id !== appId));
    setZOrder((prev) => [...prev.filter((id) => id !== appId), appId]);
    setActiveWindowId(appId);
  }, []);

  const closeApp = useCallback((appId) => {
    setOpenWindows((prev) => prev.filter((id) => id !== appId));
    setMinimizedWindows((prev) => prev.filter((id) => id !== appId));
    setMaximizedWindows((prev) => prev.filter((id) => id !== appId));
    setZOrder((prev) => prev.filter((id) => id !== appId));
    setActiveWindowId((prev) => (prev === appId ? null : prev));
  }, []);

  const minimizeApp = useCallback((appId) => {
    setMinimizedWindows((prev) =>
      prev.includes(appId) ? prev : [...prev, appId],
    );
    setActiveWindowId(null);
  }, []);

  const toggleMaximize = useCallback((appId) => {
    setMaximizedWindows((prev) =>
      prev.includes(appId)
        ? prev.filter((id) => id !== appId)
        : [...prev, appId],
    );
  }, []);

  const focusApp = useCallback((appId) => {
    setZOrder((prev) => [...prev.filter((id) => id !== appId), appId]);
    setActiveWindowId(appId);
  }, []);

  const handleTaskbarClick = useCallback(
    (appId) => {
      if (activeWindowId === appId && !minimizedWindows.includes(appId))
        minimizeApp(appId);
      else if (minimizedWindows.includes(appId)) {
        setMinimizedWindows((prev) => prev.filter((id) => id !== appId));
        focusApp(appId);
      } else focusApp(appId);
    },
    [activeWindowId, minimizedWindows, minimizeApp, focusApp],
  );

  // === Gaya ikon sesuai viewMode ===
  const getIconGridClass = () => {
    switch (viewMode) {
      case "large":
        return "flex-wrap gap-10";
      case "medium":
        return "flex-wrap gap-6";
      case "small":
        return "flex-wrap gap-3";
      case "list":
        return "flex-col gap-2 items-start";
      default:
        return "flex-wrap gap-6";
    }
  };

  const wallpaperCfg = WALLPAPER_MAP[wallpaper] || WALLPAPER_MAP.default;

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-slate-950"
      onContextMenu={handleDesktopContextMenu}
      onClick={() => contextMenu && setContextMenu(null)}
    >
      {/* Wallpaper */}
      <div className={`absolute inset-0 ${wallpaperCfg.gradient}`} />
      <div
        className={`absolute w-96 h-96 rounded-full blur-[120px] ${wallpaperCfg.blobs[0]}`}
      />
      <div
        className={`absolute w-96 h-96 rounded-full blur-[120px] ${wallpaperCfg.blobs[1]}`}
      />

      {/* Ikon Folder Desktop */}
      <div
        key={refreshKey}
        className={`absolute inset-0 flex flex-col items-center justify-center pb-20 z-10 ${
          viewMode === "list" ? "items-start pl-10" : ""
        }`}
      >
        <div className={`flex justify-center ${getIconGridClass()}`}>
          {desktopApps.map((app) => (
            <DesktopIcon
              key={app.id}
              app={app}
              onOpen={openApp}
              viewMode={viewMode}
            />
          ))}
        </div>
      </div>

      {/* Windows */}
      {openWindows.map((appId) => {
        const app = allApps.find((a) => a.id === appId);
        const AppContent = APP_COMPONENTS[appId];
        if (!app || !AppContent) return null;
        const IconComponent =
          app.icon === "FaShareNodes"
            ? FaShareNodes
            : Icons[app.icon] || Icons.FiFile;
        const zIndex = 50 + zOrder.indexOf(appId);

        return (
          <Window
            key={appId}
            title={app.title}
            icon={IconComponent}
            isOpen={true}
            isMinimized={minimizedWindows.includes(appId)}
            isMaximized={maximizedWindows.includes(appId)}
            zIndex={zIndex}
            onFocus={() => focusApp(appId)}
            onClose={() => closeApp(appId)}
            onMinimize={() => minimizeApp(appId)}
            onMaximize={() => toggleMaximize(appId)}
          >
            <AppContent />
          </Window>
        );
      })}

      {/* Start Menu */}
      <StartMenu
        isOpen={startMenuOpen}
        onOpenApp={openApp}
        onClose={() => setStartMenuOpen(false)}
      />

      {/* Taskbar */}
      <Taskbar
        openWindows={openWindows}
        minimizedWindows={minimizedWindows}
        activeWindowId={activeWindowId}
        onToggleStart={() => setStartMenuOpen((v) => !v)}
        onTaskbarClick={handleTaskbarClick}
        onOpenApp={openApp}
      />

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu(null)}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onRefresh={() => setRefreshKey((k) => k + 1)}
          onOpenDisplaySettings={() => setShowDisplaySettings(true)}
          onOpenPersonalize={() => setShowPersonalize(true)}
        />
      )}

      {/* Panel Pengaturan */}
      {showDisplaySettings && (
        <DisplaySettings onClose={() => setShowDisplaySettings(false)} />
      )}
      {showPersonalize && (
        <PersonalizePanel
          onClose={() => setShowPersonalize(false)}
          currentWallpaper={wallpaper}
          setCurrentWallpaper={setWallpaper}
        />
      )}
    </div>
  );
}
