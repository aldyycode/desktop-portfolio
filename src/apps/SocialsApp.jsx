import {useState} from "react";
import {FiMail, FiCopy, FiCheck, FiExternalLink} from "react-icons/fi";
import {FaGithub, FaInstagram, FaLinkedin} from "react-icons/fa6";
import {socials} from "../data/portfolioData";

const ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  email: FiMail,
};
export default function SocialsApp() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (social) => {
    try {
      const textToCopy = social.id === "email" ? social.username : social.url;
      await navigator.clipboard.writeText(textToCopy);
      setCopiedId(social.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      alert("Gagal menyalin. Browser mungkin tidak mendukung clipboard.");
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-xl font-bold text-white mb-1">Social Media</h1>
      <p className="text-white/50 text-xs mb-6">
        Mari terhubung! Klik untuk membuka atau salin tautan.
      </p>

      <div className="space-y-3">
        {socials.map((social) => {
          const Icon = ICON_MAP[social.id] || FiExternalLink;
          const isCopied = copiedId === social.id;

          return (
            <div
              key={social.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: `${social.color}20`,
                  color: social.color,
                }}
              >
                <Icon size={20} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium">{social.name}</p>
                <p className="text-white/50 text-xs truncate">
                  {social.username}
                </p>
              </div>

              <div className="flex gap-1.5">
                <button
                  onClick={() => handleCopy(social)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
                  title={isCopied ? "Tersalin!" : "Salin"}
                >
                  {isCopied ? (
                    <FiCheck size={16} className="text-green-400" />
                  ) : (
                    <FiCopy size={16} />
                  )}
                </button>

                <a
                  href={social.url}
                  target={social.id === "email" ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 transition"
                  title="Buka"
                >
                  <FiExternalLink size={16} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {copiedId && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg bg-green-500/90 text-white text-sm animate-fade-in z-[200]">
          ✓ Tautan berhasil disalin!
        </div>
      )}
    </div>
  );
}
