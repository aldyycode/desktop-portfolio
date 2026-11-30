import {FiDownload} from "react-icons/fi";
import {profile} from "../data/portfolioData";

export default function ResumeApp() {
  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-white">Resume</h1>
          <p className="text-white/50 text-xs">Curriculum Vitae</p>
        </div>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            alert("Hubungkan ke file PDF CV-mu di sini.");
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/30 text-cyan-200 text-xs font-medium transition"
        >
          <FiDownload size={14} /> Download PDF
        </a>
      </div>

      <div className="space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-2">
            Ringkasan
          </h2>
          <p className="text-white/70 text-sm leading-relaxed">{profile.bio}</p>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-2">
            Keahlian
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs"
              >
                {s}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-2">
            Pengalaman
          </h2>
          <div className="space-y-3">
            {profile.experience.map((exp, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
              >
                <div className="flex justify-between">
                  <p className="text-white text-sm font-medium">{exp.title}</p>
                  <span className="text-white/40 text-xs">{exp.year}</span>
                </div>
                <p className="text-cyan-300 text-xs mt-0.5">{exp.company}</p>
                <p className="text-white/60 text-xs mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
