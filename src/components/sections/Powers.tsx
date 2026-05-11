import { motion } from "framer-motion";
import { Zap, Wind, Waves, Moon, Sword, Flame } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [Sword, Wind, Waves, Moon, Zap, Flame];
const colors = [
  { color: "from-red-900/40 to-black", glow: "rgba(239,68,68,0.6)", border: "border-red-600/50 hover:border-red-500", textColor: "text-red-400" },
  { color: "from-sky-900/30 to-black", glow: "rgba(56,189,248,0.4)", border: "border-sky-600/40 hover:border-sky-500", textColor: "text-sky-400" },
  { color: "from-blue-900/30 to-black", glow: "rgba(59,130,246,0.4)", border: "border-blue-600/40 hover:border-blue-500", textColor: "text-blue-400" },
  { color: "from-purple-900/30 to-black", glow: "rgba(168,85,247,0.4)", border: "border-purple-600/40 hover:border-purple-500", textColor: "text-purple-400" },
  { color: "from-amber-900/30 to-black", glow: "rgba(245,158,11,0.4)", border: "border-amber-600/40 hover:border-amber-500", textColor: "text-amber-400" },
  { color: "from-orange-900/30 to-black", glow: "rgba(249,115,22,0.4)", border: "border-orange-600/40 hover:border-orange-500", textColor: "text-orange-400" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Powers() {
  const { t } = useLanguage();

  return (
    <section id="powers" className="relative py-24 bg-black overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.05),transparent_60%)] pointer-events-none"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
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
            &#9670; {t.powers.eyebrow} &#9670;
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tight mb-4">
            {t.powers.heading}
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{t.powers.sub}</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {t.powers.items.map((power, i) => {
            const Icon = icons[i];
            const style = colors[i];
            return (
              <motion.div
                key={power.name}
                variants={cardVariants}
                whileHover={{ scale: 1.03, y: -5, boxShadow: `0 0 40px ${style.glow}` }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative group rounded-sm border ${style.border} bg-gradient-to-b ${style.color} p-6 cursor-default overflow-hidden transition-all duration-300`}
                data-testid={`card-power-${i}`}
              >
                <div
                  className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `radial-gradient(circle at top right, ${style.glow}, transparent 70%)` }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm"
                  style={{ background: `linear-gradient(135deg, ${style.glow.replace("0.6", "0.1").replace("0.4", "0.08")}, transparent)` }}
                />
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-sm bg-black/50 border ${style.border.split(" ")[0]} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${style.textColor}`} />
                  </div>
                  <h3 className={`text-xl font-serif font-bold ${style.textColor} mb-1 tracking-wide`}>
                    {power.name}
                  </h3>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-mono mb-3">{power.user}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{power.description}</p>
                  <div className="mt-4 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300" style={{ color: style.glow }} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
