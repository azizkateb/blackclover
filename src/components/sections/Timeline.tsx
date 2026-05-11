import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const arcColors = [
  "#ef4444", "#f97316", "#a855f7", "#3b82f6",
  "#06b6d4", "#22c55e", "#eab308", "#ec4899",
];

export default function Timeline() {
  const { t } = useLanguage();

  return (
    <section id="story" className="relative py-24 bg-black overflow-hidden">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none hidden lg:block" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-primary font-mono tracking-widest text-sm uppercase mb-4">
            &#9670; {t.timeline.eyebrow} &#9670;
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tight mb-4">
            {t.timeline.heading}
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{t.timeline.sub}</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
        </motion.div>

        <div className="relative space-y-12">
          {t.timeline.items.map((arc, index) => {
            const isLeft = index % 2 === 0;
            const color = arcColors[index];
            return (
              <motion.div
                key={arc.arc}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                className={`flex items-start gap-6 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"} flex-row`}
                data-testid={`timeline-arc-${index}`}
              >
                <div className={`flex-1 ${isLeft ? "lg:text-right" : "lg:text-left"}`}>
                  <motion.div
                    className="relative p-6 border border-white/8 hover:border-white/20 transition-all duration-300 bg-zinc-950/50 rounded-sm group"
                    whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${color}20` }}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `linear-gradient(to right, transparent, ${color}, transparent)` }}
                    />
                    <div
                      className="inline-block text-xs font-mono uppercase tracking-widest px-2 py-0.5 mb-2 rounded-sm"
                      style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}
                    >
                      {arc.arc}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white mb-2">{arc.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-3">{arc.description}</p>
                    <p className="text-xs text-gray-600 font-mono uppercase tracking-wider">{arc.episode}</p>
                  </motion.div>
                </div>

                <div className="hidden lg:flex flex-col items-center flex-shrink-0 pt-6">
                  <motion.div
                    className="w-4 h-4 rounded-full border-2 relative z-10"
                    style={{ background: color, borderColor: color, boxShadow: `0 0 15px ${color}` }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  />
                </div>
                <div className="hidden lg:block flex-1" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
