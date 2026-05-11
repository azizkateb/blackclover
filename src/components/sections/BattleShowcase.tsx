import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const battleStyles = [
  { gradient: "from-red-900 via-red-950 to-black", accentGlow: "rgba(239,68,68,0.6)", borderColor: "#ef4444", number: "01" },
  { gradient: "from-purple-950 via-zinc-950 to-black", accentGlow: "rgba(168,85,247,0.5)", borderColor: "#a855f7", number: "02" },
  { gradient: "from-zinc-900 via-red-950/30 to-black", accentGlow: "rgba(239,68,68,0.4)", borderColor: "#dc2626", number: "03" },
];

export default function BattleShowcase() {
  const { t } = useLanguage();

  return (
    <section id="battle" className="relative py-24 bg-zinc-950 overflow-hidden">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(239,68,68,0.04), transparent 60%)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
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
            &#9670; {t.battle.eyebrow} &#9670;
          </span>
          <h2 className="text-4xl md:text-6xl font-serif font-black text-white tracking-tight mb-4">
            {t.battle.heading}
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">{t.battle.sub}</p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6 shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.battle.items.map((battle, index) => {
            const style = battleStyles[index];
            return (
              <motion.div
                key={battle.title}
                initial={{ opacity: 0, y: 50, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="relative group overflow-hidden rounded-sm cursor-default"
                data-testid={`panel-battle-${index}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient}`} />
                <div
                  className="absolute inset-0 opacity-5"
                  style={{
                    backgroundImage: `repeating-linear-gradient(45deg, ${style.borderColor}, ${style.borderColor} 1px, transparent 1px, transparent 20px)`,
                  }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 50% 30%, ${style.accentGlow}, transparent 60%)` }}
                />
                <div
                  className="absolute inset-0 border border-white/10 group-hover:border-opacity-40 transition-all duration-300 rounded-sm"
                  style={{ borderColor: `${style.borderColor}30` }}
                />
                <div
                  className="absolute top-0 left-0 right-0 h-px opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: style.borderColor }}
                />

                <div className="relative z-10 p-8 min-h-[400px] flex flex-col justify-between">
                  <div>
                    <motion.div
                      className="text-8xl font-serif font-black opacity-10 group-hover:opacity-20 transition-opacity duration-300 leading-none mb-6"
                      style={{ color: style.borderColor }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                    >
                      {style.number}
                    </motion.div>
                    <div
                      className="inline-block text-xs font-mono uppercase tracking-widest px-2 py-1 rounded-sm mb-4"
                      style={{ background: `${style.borderColor}20`, color: style.borderColor, border: `1px solid ${style.borderColor}40` }}
                    >
                      {battle.subtitle}
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-4 leading-tight">{battle.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{battle.description}</p>
                  </div>
                  <div>
                    <motion.div
                      className="h-px mt-6"
                      style={{ background: `linear-gradient(to right, ${style.borderColor}80, transparent)` }}
                      initial={{ scaleX: 0, originX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                    />
                    <div className="flex items-center gap-2 mt-3">
                      <motion.div
                        className="w-2 h-2 rounded-full"
                        style={{ background: style.borderColor }}
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-xs font-mono uppercase tracking-widest" style={{ color: style.borderColor }}>
                        {t.battle.signatureBattle}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
