import {useState, useCallback, useEffect} from "react";
import Window from "./components/Window";
import Taskbar from "./components/Taskbar";
import DesktopIcon from "./components/DesktopIcon";
import StartMenu from "./components/StartMenu";
import ContextMenu from "./components/ContextMenu";
import PersonalizePanel from "./components/PersonalizePanel";
import CalendarPanel from "./components/CalendarPanel";
import AboutApp from "./apps/AboutApp";
import ProjectsApp from "./apps/ProjectsApp";
import SocialsApp from "./apps/SocialsApp";
import ContactApp from "./apps/ContactApp";
import ResumeApp from "./apps/ResumeApp";
import {desktopApps, taskbarApps} from "./data/portfolioData";
import * as Icons from "react-icons/fi";
import {FaShareNodes} from "react-icons/fa6";

/* ============================================================
   Konfigurasi Aplikasi & Wallpaper
   ============================================================ */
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

/* ============================================================
   Utilitas Layout Folder
   ============================================================ */
const CELL_SIZE = 128;

const getDefaultPositions = (apps, screenWidth, screenHeight) => {
  const positions = {};
  const totalCols = Math.min(
    Math.max(3, Math.floor(screenWidth / CELL_SIZE) - 2),
    5,
  );
  const startCol = Math.max(
    0,
    Math.floor((Math.floor(screenWidth / CELL_SIZE) - totalCols) / 2),
  );
  const startRow = Math.max(1, Math.floor(screenHeight / CELL_SIZE / 2) - 1);

  apps.forEach((app, idx) => {
    positions[app.id] = {
      col: startCol + (idx % totalCols),
      row: startRow + Math.floor(idx / totalCols),
    };
  });
  return positions;
};

/* ============================================================
   Komponen Utama
   ============================================================ */
export default function App() {
  /* ----- State Window Management ----- */
  const [openWindows, setOpenWindows] = useState([]);
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [maximizedWindows, setMaximizedWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zOrder, setZOrder] = useState([]);

  /* ----- State UI Desktop ----- */
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);
  const [viewMode, setViewMode] = useState("medium");
  const [wallpaper, setWallpaper] = useState("default");
  const [showPersonalize, setShowPersonalize] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  /* ----- Brightness & Volume (persist) ----- */
  const [brightness, setBrightnessState] = useState(() => {
    const saved = localStorage.getItem("desktop_brightness");
    return saved ? Number(saved) : 100;
  });
  const [volume, setVolumeState] = useState(() => {
    const saved = localStorage.getItem("desktop_volume");
    return saved ? Number(saved) : 50;
  });

  /* ----- State Posisi Folder (persist) ----- */
  const [positions, setPositions] = useState(() => {
    try {
      const saved = localStorage.getItem("desktop_positions");
      if (saved) {
        const parsed = JSON.parse(saved);
        const valid = desktopApps.every((a) => parsed[a.id]);
        if (valid) return parsed;
      }
    } catch {
      /* ignore */
    }
    return getDefaultPositions(
      desktopApps,
      window.innerWidth,
      window.innerHeight,
    );
  });

  useEffect(() => {
    localStorage.setItem("desktop_positions", JSON.stringify(positions));
  }, [positions]);

  /* ----- Terapkan brightness ----- */
  useEffect(() => {
    localStorage.setItem("desktop_brightness", String(brightness));
    document.documentElement.style.filter =
      brightness === 100 ? "none" : `brightness(${brightness / 100})`;
  }, [brightness]);

  /* ----- Terapkan volume ke semua audio ----- */
  useEffect(() => {
    localStorage.setItem("desktop_volume", String(volume));
    const applyVolume = () => {
      document.querySelectorAll("audio").forEach((el) => {
        el.volume = volume / 100;
      });
    };
    applyVolume();
    const observer = new MutationObserver(applyVolume);
    observer.observe(document.body, {childList: true, subtree: true});
    return () => observer.disconnect();
  }, [volume]);

  const allApps = [...desktopApps, ...taskbarApps];

  /* ============================================================
     Handlers: Context Menu Desktop
     ============================================================ */
  const handleDesktopContextMenu = (e) => {
    if (e.target.closest("[data-desktop-icon]")) return;
    if (e.target.closest("[data-ignore-outside-click]")) return;
    e.preventDefault();
    setContextMenu({x: e.clientX, y: e.clientY});
  };

  const handleDesktopClick = (e) => {
    // Abaikan klik dari dalam panel/menu
    if (e.target.closest("[data-ignore-outside-click]")) return;

    if (contextMenu) setContextMenu(null);
    if (calendarOpen) setCalendarOpen(false);
    if (startMenuOpen) setStartMenuOpen(false);
  };

  useEffect(() => {
    const onResize = () => setContextMenu(null);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ============================================================
     Handlers: Window Management
     ============================================================ */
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
      if (activeWindowId === appId && !minimizedWindows.includes(appId)) {
        minimizeApp(appId);
      } else if (minimizedWindows.includes(appId)) {
        setMinimizedWindows((prev) => prev.filter((id) => id !== appId));
        focusApp(appId);
      } else {
        focusApp(appId);
      }
    },
    [activeWindowId, minimizedWindows, minimizeApp, focusApp],
  );

  /* ============================================================
     Handlers: Drag & Drop Folder
     ============================================================ */
  const handleDrop = useCallback((appId, newPos) => {
    setPositions((prev) => {
      const next = {...prev};
      const targetId = Object.keys(next).find(
        (id) =>
          id !== appId &&
          next[id].col === newPos.col &&
          next[id].row === newPos.row,
      );
      if (targetId) {
        next[targetId] = prev[appId];
      }
      next[appId] = newPos;
      return next;
    });
  }, []);

  const handleResetLayout = useCallback(() => {
    setPositions(
      getDefaultPositions(desktopApps, window.innerWidth, window.innerHeight),
    );
    localStorage.removeItem("desktop_positions");
  }, []);

  /* ============================================================
     Utilitas
     ============================================================ */
  const wallpaperCfg = WALLPAPER_MAP[wallpaper] || WALLPAPER_MAP.default;
  void refreshKey;

  /* ============================================================
     Render
     ============================================================ */
  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-slate-950"
      onContextMenu={handleDesktopContextMenu}
      onClick={handleDesktopClick}
    >
      {/* Wallpaper */}
      <div className={`absolute inset-0 ${wallpaperCfg.gradient}`} />
      <div
        className={`absolute w-96 h-96 rounded-full blur-[120px] ${wallpaperCfg.blobs[0]}`}
      />
      <div
        className={`absolute w-96 h-96 rounded-full blur-[120px] ${wallpaperCfg.blobs[1]}`}
      />

      {/* Desktop Icons Area */}
      <div className="absolute inset-0 z-10">
        {desktopApps.map((app) => (
          <div key={app.id} data-desktop-icon>
            <DesktopIcon
              app={app}
              onOpen={openApp}
              viewMode={viewMode}
              position={positions[app.id] || {col: 0, row: 0}}
              onDrop={(newPos) => handleDrop(app.id, newPos)}
              cellSize={CELL_SIZE}
            />
          </div>
        ))}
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

      {/* Calendar Panel */}
      <CalendarPanel
        isOpen={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        brightness={brightness}
        setBrightness={setBrightnessState}
        volume={volume}
        setVolume={setVolumeState}
      />

      {/* Taskbar */}
      <Taskbar
        openWindows={openWindows}
        minimizedWindows={minimizedWindows}
        activeWindowId={activeWindowId}
        onToggleStart={() => {
          setStartMenuOpen((v) => !v);
          if (calendarOpen) setCalendarOpen(false);
        }}
        onTaskbarClick={handleTaskbarClick}
        onOpenApp={openApp}
        onClockClick={() => {
          setCalendarOpen((v) => !v);
          if (startMenuOpen) setStartMenuOpen(false);
        }}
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
          onOpenPersonalize={() => setShowPersonalize(true)}
          onResetLayout={handleResetLayout}
        />
      )}

      {/* Panel Personalize */}
      {showPersonalize && (
        <PersonalizePanel
          onClose={() => setShowPersonalize(false)}
          currentWallpaper={wallpaper}
          setCurrentWallpaper={setWallpaper}
          onResetLayout={handleResetLayout}
        />
      )}
    </div>
  );
}
