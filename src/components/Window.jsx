import {useRef, useState, useCallback, useEffect} from "react";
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
}) {
  const nodeRef = useRef(null);
  const [position, setPosition] = useState({x: 0, y: 0});
  const [isMobile] = useState(() => window.innerWidth < 768);

  // Hitung posisi tengah layar saat pertama kali dirender
  useEffect(() => {
    if (!isMobile && !isMaximized) {
      const x =
        (window.innerWidth - Math.min(720, window.innerWidth * 0.9)) / 2;
      const y =
        (window.innerHeight - 56 - Math.min(560, window.innerHeight * 0.75)) /
        2;
      setPosition({x: Math.max(0, x), y: Math.max(0, y)});
    }
  }, [isMobile, isMaximized]);

  const handleDrag = useCallback((e, data) => {
    const newY = Math.max(0, data.y);
    setPosition({x: data.x, y: newY});
  }, []);

  if (!isOpen) return null;

  const mobileStyle = isMobile
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "calc(100vh - 56px)",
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
      className="flex flex-col overflow-hidden rounded-xl shadow-2xl animate-window-open glass border border-white/20"
      style={{
        width: isMaximized || isMobile ? "100%" : "min(720px, 90vw)",
        height: isMaximized || isMobile ? "100%" : "min(560px, 75vh)",
        ...containerStyle,
      }}
    >
      {/* Title Bar */}
      <div
        className={`flex items-center justify-between px-4 py-2.5 bg-slate-800/90 border-b border-white/10 ${isMobile ? "" : "cursor-move"}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {Icon && <Icon size={16} className="text-cyan-400" />}
          <span className="text-sm font-medium text-white/90 truncate">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onMinimize}
            className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition"
          >
            <FiMinus size={14} />
          </button>
          <button
            onClick={onMaximize}
            className="p-1.5 rounded hover:bg-white/10 text-white/70 hover:text-white transition"
          >
            {isMaximized ? <FiCopy size={12} /> : <FiSquare size={12} />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-red-500/80 text-white/70 hover:text-white transition"
          >
            <FiX size={14} />
          </button>
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-auto bg-slate-900/80 text-white/90">
        {children}
      </div>
    </div>
  );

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
