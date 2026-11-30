import {FiMapPin, FiAward, FiBriefcase} from "react-icons/fi";
import {profile} from "../data/portfolioData";

export default function AboutApp() {
  return (
    <div className="p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-20 h-20 rounded-full bg-white/10 ring-2 ring-cyan-400/50"
        />
        <div>
          <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
          <p className="text-cyan-300 text-sm">{profile.role}</p>
          <p className="text-white/50 text-xs flex items-center gap-1 mt-1">
            <FiMapPin size={12} /> {profile.location}
          </p>
        </div>
      </div>

      {/* Bio */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-2">
          Tentang Saya
        </h2>
        <p className="text-white/70 text-sm leading-relaxed">{profile.bio}</p>
      </section>

      {/* Skills */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-3">
          Keahlian
        </h2>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-200 text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FiAward size={14} /> Pendidikan
        </h2>
        <div className="space-y-3">
          {profile.education.map((edu, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex justify-between items-start">
                <p className="text-white text-sm font-medium">{edu.title}</p>
                <span className="text-white/40 text-xs">{edu.year}</span>
              </div>
              <p className="text-cyan-300 text-xs mt-0.5">{edu.institution}</p>
              <p className="text-white/60 text-xs mt-1">{edu.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section>
        <h2 className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-3 flex items-center gap-2">
          <FiBriefcase size={14} /> Pengalaman
        </h2>
        <div className="space-y-3">
          {profile.experience.map((exp, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex justify-between items-start">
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
  );
}
