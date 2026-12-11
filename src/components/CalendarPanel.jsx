import {useState} from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiVolume2,
  FiSun,
  FiBattery,
} from "react-icons/fi";

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function CalendarPanel({isOpen, onClose}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  if (!isOpen) return null;

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = 0; i < offset; i++) {
    cells.push({day: daysInPrevMonth - offset + i + 1, muted: true});
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({day: d, muted: false});
  }
  while (cells.length < 42) {
    cells.push({day: cells.length - offset - daysInMonth + 1, muted: true});
  }

  const isToday = (d) =>
    !d.muted &&
    d.day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const goPrev = () => setViewDate(new Date(year, month - 1, 1));
  const goNext = () => setViewDate(new Date(year, month + 1, 1));
  const goToday = () =>
    setViewDate(new Date(today.getFullYear(), today.getMonth(), 1));

  // Format header: "Senin, 11 Desember 2026"
  const weekdayName = today.toLocaleDateString("id-ID", {weekday: "long"});
  const monthYearStr = today.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      {/* Klik di luar untuk menutup */}
      <div className="fixed inset-0 z-[99]" onClick={onClose} />

      {/* Panel */}
      <div className="fixed bottom-16 right-2 z-[100] w-[340px] glass rounded-2xl border border-white/15 shadow-2xl overflow-hidden animate-calendar-pop">
        {/* Header Tanggal — dirapikan */}
        <div className="px-5 pt-4 pb-4 border-b border-white/10">
          <p className="text-white/50 text-xs font-medium uppercase tracking-wider">
            {weekdayName}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <p className="text-white text-4xl font-light leading-none">
              {String(today.getDate()).padStart(2, "0")}
            </p>
            <p className="text-white/60 text-sm">{monthYearStr}</p>
          </div>
        </div>

        {/* Quick Settings — hanya Brightness, Volume, Battery */}
        <div className="grid grid-cols-3 gap-2 p-3 border-b border-white/10">
          <QuickToggle icon={FiSun} label="Brightness" active />
          <QuickToggle icon={FiVolume2} label="Volume" active />
          <QuickToggle icon={FiBattery} label="Battery" active />
        </div>

        {/* Kalender */}
        <div className="p-4">
          {/* Navigasi bulan */}
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={goPrev}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition"
            >
              <FiChevronLeft size={16} />
            </button>
            <button
              onClick={goToday}
              className="text-sm text-white font-medium hover:text-cyan-300 transition"
            >
              {MONTHS[month]} {year}
            </button>
            <button
              onClick={goNext}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white transition"
            >
              <FiChevronRight size={16} />
            </button>
          </div>

          {/* Nama hari */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map((d) => (
              <div
                key={d}
                className="text-center text-[11px] text-white/40 font-medium py-1"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Tanggal */}
          <div className="grid grid-cols-7 gap-y-1">
            {cells.map((cell, idx) => {
              const active = isToday(cell);
              return (
                <button
                  key={idx}
                  className={`relative h-9 w-9 mx-auto rounded-full text-xs flex items-center justify-center transition ${
                    active
                      ? "bg-cyan-500 text-white font-semibold"
                      : cell.muted
                        ? "text-white/20 hover:bg-white/5"
                        : "text-white/80 hover:bg-white/10"
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

function QuickToggle({icon: Icon, label, active}) {
  return (
    <button
      className={`flex flex-col items-center justify-center gap-1.5 py-2.5 rounded-lg transition ${
        active
          ? "bg-cyan-500/20 border border-cyan-400/30 text-cyan-200"
          : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10"
      }`}
      title={label}
    >
      <Icon size={16} />
      <span className="text-[9px] font-medium">{label}</span>
    </button>
  );
}
