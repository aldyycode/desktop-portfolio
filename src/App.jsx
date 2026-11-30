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

export default function App() {
  const [openWindows, setOpenWindows] = useState([]);
  const [minimizedWindows, setMinimizedWindows] = useState([]);
  const [maximizedWindows, setMaximizedWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [zOrder, setZOrder] = useState([]);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  const allApps = [...desktopApps, ...taskbarApps];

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

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950">
      {/* Wallpaper Abstrak Windows 11 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />

      {/* Ikon Folder Desktop (Rata Tengah) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 pb-20 z-10">
        <div className="flex flex-wrap justify-center gap-6 max-w-2xl">
          {desktopApps.map((app) => (
            <DesktopIcon key={app.id} app={app} onOpen={openApp} />
          ))}
        </div>
      </div>

      {/* Render Jendela Aplikasi */}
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

      {/* Start Menu (Opsional, bisa dibiarkan) */}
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
        onOpenApp={openApp} // Penting: agar ikon sosmed di taskbar bisa buka jendela
      />
    </div>
  );
}
