import {useState} from "react";
import {FiSend, FiCheckCircle, FiAlertCircle} from "react-icons/fi";

export default function ContactApp() {
  const [form, setForm] = useState({name: "", email: "", message: ""});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Nama wajib diisi.";
    if (!form.email.trim()) {
      newErrors.email = "Email wajib diisi.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Format email tidak valid.";
    }
    if (!form.message.trim()) {
      newErrors.message = "Pesan wajib diisi.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Pesan minimal 10 karakter.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Simulasi kirim (di produksi, hubungkan ke API/email service)
    setSubmitted(true);
    setForm({name: "", email: "", message: ""});
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (field) => (e) => {
    setForm({...form, [field]: e.target.value});
    if (errors[field]) setErrors({...errors, [field]: undefined});
  };

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-xl font-bold text-white mb-1">Contact</h1>
      <p className="text-white/50 text-xs mb-6">
        Ada pertanyaan atau ingin berkolaborasi? Kirim pesan di bawah ini.
      </p>

      {submitted && (
        <div className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-green-500/20 border border-green-400/30 text-green-200 text-sm">
          <FiCheckCircle size={18} />
          Pesan berhasil terkirim! Saya akan segera menghubungi kamu.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-white/70 text-xs font-medium mb-1.5">
            Nama
          </label>
          <input
            type="text"
            value={form.name}
            onChange={handleChange("name")}
            placeholder="Nama lengkap kamu"
            className={`w-full px-3 py-2 rounded-lg bg-white/5 border text-white text-sm placeholder-white/30 outline-none transition ${
              errors.name
                ? "border-red-400/60 focus:border-red-400"
                : "border-white/10 focus:border-cyan-400/60"
            }`}
          />
          {errors.name && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
              <FiAlertCircle size={12} /> {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-white/70 text-xs font-medium mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            placeholder="email@example.com"
            className={`w-full px-3 py-2 rounded-lg bg-white/5 border text-white text-sm placeholder-white/30 outline-none transition ${
              errors.email
                ? "border-red-400/60 focus:border-red-400"
                : "border-white/10 focus:border-cyan-400/60"
            }`}
          />
          {errors.email && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
              <FiAlertCircle size={12} /> {errors.email}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label className="block text-white/70 text-xs font-medium mb-1.5">
            Pesan
          </label>
          <textarea
            rows={5}
            value={form.message}
            onChange={handleChange("message")}
            placeholder="Tulis pesanmu di sini..."
            className={`w-full px-3 py-2 rounded-lg bg-white/5 border text-white text-sm placeholder-white/30 outline-none transition resize-none ${
              errors.message
                ? "border-red-400/60 focus:border-red-400"
                : "border-white/10 focus:border-cyan-400/60"
            }`}
          />
          {errors.message && (
            <p className="flex items-center gap-1 text-red-400 text-xs mt-1">
              <FiAlertCircle size={12} /> {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white text-sm font-medium transition shadow-lg shadow-cyan-500/20"
        >
          <FiSend size={16} /> Kirim Pesan
        </button>
      </form>
    </div>
  );
}
