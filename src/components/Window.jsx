import {useRef, useState, useCallback} from "react";
import Draggable from "react-draggable";
import {FiMinus, FiSquare, FiX, FiCopy} from "react-icons/fi";

export default function Window({
  title,
  icon: Icon,
  children,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  initialPosition = {x: 100, y: 80},
}) {
  const nodeRef = useRef(null);
  const [position, setPosition] = useState(initialPosition);
  const [isMobile] = useState(() => window.innerWidth < 768);

  const handleDrag = useCallback((e, data) => {
    // Cegah jendela keluar dari batas atas layar
    const newY = Math.max(0, data.y);
    setPosition({x: data.x, y: newY});
  }, []);

  if (!isOpen) return null;

  // Mobile: full-screen, tidak bisa di-drag
  const mobileStyle = isMobile
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "calc(100vh - 56px)", // dikurangi taskbar
        zIndex,
      }
    : {};

  const maximizedStyle = isMaximized
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "calc(100vh - 56px)",
        zIndex,
      }
    : {};

  const containerStyle = isMobile ? mobileStyle : maximizedStyle;

  const windowBody = (
    <div
      onMouseDown={onFocus}
      className="flex flex-col overflow-hidden rounded-lg shadow-window animate-window-open glass border border-white/10"
      style={{
        width: isMaximized || isMobile ? "100%" : "min(720px, 90vw)",
        height: isMaximized || isMobile ? "100%" : "min(560px, 75vh)",
        ...containerStyle,
      }}
    >
      {/* Title Bar */}
      <div
        className={`flex items-center justify-between px-3 py-2 bg-gradient-to-r from-slate-900/90 to-slate-800/90 border-b border-white/10 ${
          isMobile ? "" : "cursor-move"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {Icon && (
            <div className="p-1 rounded bg-white/10">
              <Icon size={14} className="text-white" />
            </div>
          )}
          <span className="text-sm font-medium text-white/90 truncate">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={onMinimize}
            className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition"
            title="Minimize"
          >
            <FiMinus size={14} />
          </button>
          <button
            onClick={onMaximize}
            className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition"
            title={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? <FiCopy size={12} /> : <FiSquare size={12} />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-red-500/80 text-white/70 hover:text-white transition"
            title="Close"
          >
            <FiX size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-slate-900/60 text-white/90">
        {children}
      </div>
    </div>
  );

  // Di mobile atau maximize, tidak perlu draggable
  if (isMobile || isMaximized) {
    return (
      <div style={{...containerStyle, display: isMinimized ? "none" : "block"}}>
        {windowBody}
      </div>
    );
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      position={position}
      onDrag={handleDrag}
      onStart={onFocus}
      bounds={{top: 0}}
      handle=".cursor-move"
    >
      <div
        ref={nodeRef}
        style={{
          position: "absolute",
          zIndex,
          display: isMinimized ? "none" : "block",
        }}
      >
        {windowBody}
      </div>
    </Draggable>
  );
}
