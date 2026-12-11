import {useState, useEffect, useRef} from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiVolume2,
  FiVolumeX,
  FiSun,
  FiBattery,
  FiBatteryCharging,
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

export default function CalendarPanel({
  isOpen,
  onClose,
  brightness,
  setBrightness,
  volume,
  setVolume,
}) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [openSlider, setOpenSlider] = useState(null); // "brightness" | "volume" | "battery" | null
  const [battery, setBattery] = useState(null);
  const batteryRef = useRef(null);

  /* === Battery Status API (real-time) === */
  useEffect(() => {
    let mounted = true;
    const updateBattery = (b) => {
      if (!mounted) return;
      setBattery({
        level: Math.round(b.level * 100),
        charging: b.charging,
        chargingTime: b.chargingTime,
        dischargingTime: b.dischargingTime,
      });
    };

    if (navigator.getBattery) {
      navigator
        .getBattery()
        .then((b) => {
          batteryRef.current = b;
          updateBattery(b);
          b.addEventListener("levelchange", () => updateBattery(b));
          b.addEventListener("chargingchange", () => updateBattery(b));
        })
        .catch(() => {
          if (mounted) setBattery({unsupported: true});
        });
    } else {
      setBattery({unsupported: true});
    }

    return () => {
      mounted = false;
    };
  }, []);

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

  const weekdayName = today.toLocaleDateString("id-ID", {weekday: "long"});
  const monthYearStr = today.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });

  const toggle = (key) => setOpenSlider((prev) => (prev === key ? null : key));

  const batteryText = battery
    ? battery.unsupported
      ? "N/A"
      : `${battery.level}%${battery.charging ? " ⚡" : ""}`
    : "…";

  return (
    <>
      {/* Backdrop transparan: klik = tutup */}
      <div className="fixed inset-0 z-[99]" onClick={onClose} />

      {/* Panel: data-ignore-outside-click mencegah App.jsx menutupnya */}
      <div
        data-ignore-outside-click
        className="fixed bottom-16 right-2 z-[100] w-[340px] glass rounded-2xl border border-white/15 shadow-2xl overflow-hidden animate-calendar-pop"
      >
        {/* Header Tanggal */}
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

        {/* Quick Settings */}
        <div className="p-3 border-b border-white/10">
          <div className="grid grid-cols-3 gap-2">
            <QuickToggle
              icon={FiSun}
              label="Brightness"
              active={openSlider === "brightness"}
              onClick={() => toggle("brightness")}
            />
            <QuickToggle
              icon={volume === 0 ? FiVolumeX : FiVolume2}
              label={volume === 0 ? "Muted" : `Vol ${volume}%`}
              active={openSlider === "volume"}
              onClick={() => toggle("volume")}
            />
            <QuickToggle
              icon={battery?.charging ? FiBatteryCharging : FiBattery}
              label={batteryText}
              active={openSlider === "battery"}
              onClick={() => toggle("battery")}
            />
          </div>

          {/* Slider area */}
          {openSlider === "brightness" && (
            <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/10 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/70 text-xs flex items-center gap-1.5">
                  <FiSun size={12} /> Brightness
                </span>
                <span className="text-white text-xs font-medium">
                  {brightness}%
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          {openSlider === "volume" && (
            <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/10 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/70 text-xs flex items-center gap-1.5">
                  {volume === 0 ? (
                    <FiVolumeX size={12} />
                  ) : (
                    <FiVolume2 size={12} />
                  )}
                  Volume
                </span>
                <span className="text-white text-xs font-medium">
                  {volume}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}

          {openSlider === "battery" && (
            <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/10 animate-fade-in">
              {battery?.unsupported ? (
                <p className="text-white/60 text-xs">
                  Browser ini tidak mendukung Battery Status API.
                </p>
              ) : battery ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/70 text-xs flex items-center gap-1.5">
                      {battery.charging ? (
                        <FiBatteryCharging size={12} />
                      ) : (
                        <FiBattery size={12} />
                      )}
                      {battery.charging
                        ? "Mengisi daya"
                        : "Menggunakan baterai"}
                    </span>
                    <span className="text-white text-xs font-medium">
                      {battery.level}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        battery.level > 50
                          ? "bg-green-400"
                          : battery.level > 20
                            ? "bg-yellow-400"
                            : "bg-red-400"
                      }`}
                      style={{width: `${battery.level}%`}}
                    />
                  </div>
                  <p className="text-white/40 text-[10px] mt-2">
                    {battery.charging
                      ? "Status: charging"
                      : "Status: discharging"}
                  </p>
                </>
              ) : (
                <p className="text-white/60 text-xs">Membaca status baterai…</p>
              )}
            </div>
          )}
        </div>

        {/* Kalender */}
        <div className="p-4">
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

function QuickToggle({icon: Icon, label, active, onClick}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1.5 py-2.5 rounded-lg transition ${
        active
          ? "bg-cyan-500/20 border border-cyan-400/30 text-cyan-200"
          : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10"
      }`}
      title={label}
    >
      <Icon size={16} />
      <span className="text-[9px] font-medium truncate max-w-full">
        {label}
      </span>
    </button>
  );
}
