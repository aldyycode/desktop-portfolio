import {useRef, useState} from "react";

export default function DesktopIcon({
  app,
  onOpen,
  viewMode = "medium",
  position, // { col, row }
  onDrop, // (newPos) => void
  cellSize, // ukuran sel grid (px)
}) {
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({x: 0, y: 0});
  const [preview, setPreview] = useState(null);
  const startRef = useRef(null);

  // Ukuran visual sesuai viewMode
  const sizeClass =
    {
      large: "w-32",
      medium: "w-28",
      small: "w-24",
    }[viewMode] || "w-28";

  const folderClass =
    {
      large: "w-20 h-16",
      medium: "w-16 h-12",
      small: "w-14 h-10",
    }[viewMode] || "w-16 h-12";

  const textClass =
    {
      large: "text-sm",
      medium: "text-xs",
      small: "text-[11px]",
    }[viewMode] || "text-xs";

  // Posisi absolut berdasarkan cell grid
  const left = position.col * cellSize;
  const top = position.row * cellSize;

  const handlePointerDown = (e) => {
    // Hanya drag dengan klik kiri
    if (e.button !== 0) return;
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    startRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originLeft: left,
      originTop: top,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };
    setDragging(true);
    setPreview({left, top});
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging || !startRef.current) return;
    const dx = e.clientX - startRef.current.startX;
    const dy = e.clientY - startRef.current.startY;
    setDragOffset({x: dx, y: dy});
    setPreview({
      left: startRef.current.originLeft + dx,
      top: startRef.current.originTop + dy,
    });
  };

  const handlePointerUp = (e) => {
    if (!dragging || !startRef.current) return;

    const dx = e.clientX - startRef.current.startX;
    const dy = e.clientY - startRef.current.startY;

    // Jika gerakan sangat kecil → anggap klik (buka app)
    if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
      onOpen(app.id);
    } else {
      // Hitung cell baru hasil snap
      const newCol = Math.max(0, Math.round((left + dx) / cellSize));
      const newRow = Math.max(0, Math.round((top + dy) / cellSize));
      onDrop({col: newCol, row: newRow});
    }

    setDragging(false);
    setDragOffset({x: 0, y: 0});
    setPreview(null);
    startRef.current = null;
  };

  const isDragging =
    dragging && (Math.abs(dragOffset.x) > 5 || Math.abs(dragOffset.y) > 5);

  return (
    <div
      className={`absolute group flex flex-col items-center justify-center gap-2 p-2 rounded-xl select-none cursor-pointer transition-colors ${
        isDragging
          ? "z-50 bg-white/15 shadow-2xl scale-105 cursor-grabbing"
          : "hover:bg-white/10"
      }`}
      style={{
        left: isDragging ? preview.left : left,
        top: isDragging ? preview.top : top,
        width: cellSize,
        height: cellSize,
        transition: isDragging
          ? "none"
          : "left 0.25s cubic-bezier(0.16,1,0.3,1), top 0.25s cubic-bezier(0.16,1,0.3,1)",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={() => !isDragging && onOpen(app.id)}
    >
      {/* Bentuk Folder */}
      <div
        className={`relative ${folderClass} bg-gradient-to-b from-yellow-300 to-amber-500 rounded-md shadow-lg shadow-black/30 transition-transform ${
          isDragging ? "" : "group-hover:-translate-y-1"
        }`}
        style={{pointerEvents: "none"}}
      >
        <div className="absolute -top-2 left-0 w-1/2 h-2.5 bg-yellow-400 rounded-t-md" />
        <div className="absolute inset-0 border-t border-white/40 rounded-md rounded-tl-none opacity-50" />
      </div>

      {/* Judul Folder */}
      <span
        className={`${textClass} text-white text-center font-medium drop-shadow-md leading-tight break-words`}
        style={{pointerEvents: "none"}}
      >
        {app.name}
      </span>
    </div>
  );
}
