import {useState, useCallback} from "react";
import Window from "./components/Window";
import Taskbar from "./components/Taskbar";
import DesktopIcon from "./components/DesktopIcon";
import StartMenu from "./components/StartMenu";
import AboutApp from "./apps/AboutApp";
import ProjectsApp from "./apps/ProjectsApp";
import SocialsApp from "./apps/SocialsApp";
import ContactApp from "./apps/ContactApp";
import ResumeApp from "./apps/ResumeApp";
import * as Icons from "react-icons/fi";
import {apps} from "./data/portfolioData";

const APP_COMPONENTS = {
  about: AboutApp,
  projects: ProjectsApp,
  socials: SocialsApp,
  contact: ContactApp,
  resume: ResumeApp,
};

export default function App() {
  const [openWindows, setOpenWindows] = useState([]); // array of app ids
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [maximizedWindows, setMaximizedWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zOrder, setZOrder] = useState([]); // urutan z-index
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // Buka aplikasi (atau restore jika sudah terbuka)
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
        // Klik app aktif → minimize
        minimizeApp(appId);
      } else if (minimizedWindows.includes(appId)) {
        // Restore
        setMinimizedWindows((prev) => prev.filter((id) => id !== appId));
        focusApp(appId);
      } else {
        focusApp(appId);
      }
    },
    [activeWindowId, minimizedWindows, minimizeApp, focusApp],
  );

  // Cek apakah icon app sudah terbuka (untuk badge visual)
  const isAppOpen = (appId) => openWindows.includes(appId);

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at top, #1e3a8a 0%, #0f172a 50%, #020617 100%)",
      }}
    >
      {/* Wallpaper decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-purple-500/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-blue-500/20 blur-[120px]" />
      </div>

      {/* Desktop icons */}
      <div className="absolute top-4 left-4 grid grid-cols-1 gap-1 z-10">
        {apps.map((app) => (
          <DesktopIcon
            key={app.id}
            app={app}
            onOpen={openApp}
            isOpen={isAppOpen(app.id)}
          />
        ))}
      </div>

      {/* Desktop hint */}
      <div className="absolute top-4 right-4 text-right z-10 pointer-events-none">
        <p className="text-white/30 text-xs">
          Double-click ikon untuk membuka aplikasi
        </p>
        <p className="text-white/20 text-[10px] mt-0.5">
          (single-click di mobile)
        </p>
      </div>

      {/* Windows */}
      {openWindows.map((appId) => {
        const app = apps.find((a) => a.id === appId);
        const AppContent = APP_COMPONENTS[appId];
        if (!app || !AppContent) return null;
        const IconComponent = Icons[app.icon] || Icons.FiFile;
        const zIndex = 50 + zOrder.indexOf(appId);

        return (
          <Window
            key={appId}
            id={appId}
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
            initialPosition={{
              x: 120 + openWindows.indexOf(appId) * 30,
              y: 60 + openWindows.indexOf(appId) * 30,
            }}
          >
            <AppContent />
          </Window>
        );
      })}

      {/* Start menu */}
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
      />
    </div>
  );
}
