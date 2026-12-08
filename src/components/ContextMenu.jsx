import {useEffect, useRef} from "react";
import {
  FiGrid,
  FiRefreshCw,
  FiMonitor,
  FiSliders,
  FiChevronRight,
  FiCheck,
} from "react-icons/fi";

export default function ContextMenu({
  x,
  y,
  onClose,
  viewMode,
  setViewMode,
  onRefresh,
  onOpenDisplaySettings,
  onOpenPersonalize,
}) {
  const menuRef = useRef(null);

  // Tutup menu saat klik di luar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  // Sesuaikan posisi jika keluar dari layar
  const menuWidth = 240;
  const menuHeight = 260;
  const adjustedX = Math.min(x, window.innerWidth - menuWidth - 8);
  const adjustedY = Math.min(y, window.innerHeight - menuHeight - 64);

  const menuItems = [
    {
      id: "view",
      label: "View",
      icon: FiGrid,
      submenu: [
        {id: "large", label: "Large Icons", action: () => setViewMode("large")},
        {
          id: "medium",
          label: "Medium Icons",
          action: () => setViewMode("medium"),
        },
        {id: "small", label: "Small Icons", action: () => setViewMode("small")},
        {id: "list", label: "List", action: () => setViewMode("list")},
      ],
    },
    {id: "refresh", label: "Refresh", icon: FiRefreshCw, action: onRefresh},
    {divider: true},
    {
      id: "display",
      label: "Display Settings",
      icon: FiMonitor,
      action: onOpenDisplaySettings,
    },
    {
      id: "personalize",
      label: "Personalize",
      icon: FiSliders,
      action: onOpenPersonalize,
    },
  ];

  return (
    <div
      ref={menuRef}
      className="fixed z-[200] w-60 py-1.5 glass rounded-lg border border-white/15 shadow-window animate-fade-in"
      style={{top: adjustedY, left: adjustedX}}
      onContextMenu={(e) => e.preventDefault()}
    >
      {menuItems.map((item, idx) => {
        if (item.divider) {
          return <div key={idx} className="h-px my-1 bg-white/10" />;
        }

        const Icon = item.icon;
        const hasSubmenu = item.submenu;

        return (
          <div key={item.id} className="relative group/menu-item">
            <button
              onClick={() => {
                if (!hasSubmenu && item.action) {
                  item.action();
                  onClose();
                }
              }}
              className="w-full flex items-center justify-between gap-3 px-3 py-2 text-white/90 hover:bg-white/10 transition text-sm"
            >
              <div className="flex items-center gap-3">
                {Icon && <Icon size={15} className="text-white/70" />}
                <span>{item.label}</span>
              </div>
              {hasSubmenu && (
                <FiChevronRight size={14} className="text-white/50" />
              )}
            </button>

            {/* Submenu */}
            {hasSubmenu && (
              <div className="absolute top-0 left-full ml-1 w-52 py-1.5 glass rounded-lg border border-white/15 shadow-window opacity-0 invisible group-hover/menu-item:opacity-100 group-hover/menu-item:visible transition-all">
                {item.submenu.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => {
                      sub.action();
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-1.5 text-white/90 hover:bg-white/10 transition text-sm"
                  >
                    <span>{sub.label}</span>
                    {viewMode === sub.id && (
                      <FiCheck size={14} className="text-cyan-400" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
