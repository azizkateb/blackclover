import { motion } from "framer-motion";
import astaImg from "@/assets/asta.jpg";
import yunoImg from "@/assets/yuno.jpg";
import noelleImg from "@/assets/noelle.jpg";
import yamiImg from "@/assets/yami.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const images = [astaImg, yunoImg, noelleImg, yamiImg];
const names = ["Asta", "Yuno", "Noelle", "Yami"];
const styles = [
  { accentColor: "#ef4444", glow: "rgba(239,68,68,0.6)", objectPos: "object-top" },
  { accentColor: "#4ade80", glow: "rgba(74,222,128,0.5)", objectPos: "object-center" },
  { accentColor: "#818cf8", glow: "rgba(129,140,248,0.5)", objectPos: "object-top" },
  { accentColor: "#a855f7", glow: "rgba(168,85,247,0.6)", objectPos: "object-top" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Characters() {
  const { t } = useLanguage();

  return (
    <section id="characters" className="relative py-24 bg-zinc-950 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-mono tracking-widest text-sm uppercase mb-4">
            &#9670; {t.characters.eyebrow} &#9670;
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tight mb-4">
            {t.characters.heading}
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{t.characters.sub}</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {t.characters.items.map((char, i) => {
            const style = styles[i];
            return (
              <motion.div
                key={names[i]}
                variants={cardVariants}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="relative group overflow-hidden rounded-sm cursor-default"
                style={{ minHeight: 480 }}
                data-testid={`card-character-${names[i].toLowerCase()}`}
              >
                <img
                  src={images[i]}
                  alt={names[i]}
                  className={`absolute inset-0 w-full h-full object-cover ${style.objectPos} transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors duration-300" />
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to top, black 0%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.2) 65%, transparent 100%)` }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: style.accentColor }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 80%, ${style.glow}, transparent 65%)` }}
                />

                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <div
                    className="inline-block text-xs font-mono uppercase tracking-widest px-2 py-0.5 rounded-sm mb-3"
                    style={{ background: `${style.accentColor}20`, border: `1px solid ${style.accentColor}50`, color: style.accentColor }}
                  >
                    {char.magic}
                  </div>
                  <h3 className="text-2xl font-serif font-black text-white mb-0.5 leading-tight">{names[i]}</h3>
                  <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: style.accentColor }}>
                    {char.title}
                  </p>
                  <div className="overflow-hidden max-h-0 group-hover:max-h-32 transition-all duration-500 ease-out">
                    <p className="text-gray-300 text-sm leading-relaxed mb-3">{char.description}</p>
                  </div>
                  <div className="h-px" style={{ background: `linear-gradient(to right, ${style.accentColor}60, transparent)` }} />
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mt-2">{char.rank}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
