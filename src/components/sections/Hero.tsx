import { motion } from "framer-motion";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import ParticleSystem from "@/components/ParticleSystem";
import { Play } from "lucide-react";
import astaImg from "@/assets/asta-hero.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { x, y } = useMouseParallax(30);
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section id="kingdom" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-black">
      <ParticleSystem count={70} />

      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(239,68,68,0.15),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3">
            <span className="w-12 h-1 bg-primary shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
            <span className="text-primary font-mono tracking-widest text-sm uppercase font-bold">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="relative text-5xl md:text-7xl lg:text-8xl font-serif font-black leading-tight tracking-tighter"
          >
            <motion.div
              className="absolute inset-x-0 -top-6 h-28 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.22),transparent_60%)] blur-3xl pointer-events-none"
              animate={{ opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            {t.hero.heading1} <br />
            <span className="text-primary relative inline-block drop-shadow-[0_0_50px_rgba(239,68,68,0.75)]">
              {t.hero.heading2}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(239,68,68,0.32), transparent 55%)", filter: "blur(30px)" }}
                animate={{ opacity: [0.25, 0.7, 0.25] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed border-l-2 border-primary/30 pl-4">
            {t.hero.sub}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-4">
            <button
              className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-wider text-sm transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.8)] hover:-translate-y-1"
              data-testid="button-hero-enter"
            >
              {t.hero.ctaPrimary}
            </button>
            <button
              className="px-8 py-4 bg-transparent border border-white/20 hover:border-white/50 text-white font-bold uppercase tracking-wider text-sm transition-all duration-300 flex items-center gap-2 group"
              data-testid="button-hero-trailer"
            >
              <Play className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
              {t.hero.ctaSecondary}
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-serif font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest font-mono">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content — Asta Image */}
        <motion.div
          className="relative h-[600px] hidden lg:flex items-end justify-center"
          style={{ x, y }}
        >
          {/* Outer crimson aura glow */}
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 55% 60%, rgba(239,68,68,0.45) 0%, rgba(139,0,0,0.25) 36%, transparent 70%)",
              filter: "blur(36px)",
            }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Secondary deep-red pulse */}
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(220,16,39,0.55), transparent 65%)",
              filter: "blur(56px)",
            }}
            animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.82, 0.35] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* Asta image */}
          <motion.img
            src={astaImg}
            alt="Asta — Black Asta form"
            className="relative z-10 h-full w-full object-cover object-center"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />

          {/* Left-edge fade */}
          <div className="absolute inset-0 pointer-events-none z-20"
            style={{ background: "linear-gradient(to right, black 0%, rgba(0,0,0,0.7) 18%, transparent 42%)" }}
          />
          {/* Right-edge fade */}
          <div className="absolute inset-0 pointer-events-none z-20"
            style={{ background: "linear-gradient(to left, black 0%, transparent 25%)" }}
          />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none z-20"
            style={{ background: "linear-gradient(to bottom, transparent, black)" }}
          />
          {/* Top fade */}
          <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none z-20"
            style={{ background: "linear-gradient(to bottom, black, transparent)" }}
          />

          {/* Floating sparks */}
          {[
            { left: 15, top: 30, delay: 0 },
            { left: 70, top: 20, delay: 0.8 },
            { left: 85, top: 55, delay: 1.4 },
            { left: 25, top: 70, delay: 0.4 },
            { left: 55, top: 15, delay: 1.1 },
            { left: 40, top: 80, delay: 0.6 },
            { left: 90, top: 35, delay: 1.7 },
            { left: 10, top: 50, delay: 2.0 },
          ].map((spark, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full z-30 pointer-events-none"
              style={{ left: `${spark.left}%`, top: `${spark.top}%`, boxShadow: "0 0 6px rgba(239,68,68,0.9)" }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.8, 0], y: [0, -40] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: spark.delay, ease: "easeOut" }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
