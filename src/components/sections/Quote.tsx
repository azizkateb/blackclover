import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Quote() {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.9, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  const words = t.quote.text.split(" ");

  return (
    <section className="relative py-40 bg-black overflow-hidden" ref={ref}>
      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: glowOpacity }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.12),transparent_60%)]" />
      </motion.div>

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(239,68,68,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        style={{ top: "20%" }}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
        style={{ bottom: "20%" }}
        animate={{ opacity: [0.7, 0.3, 0.7] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div style={{ opacity, scale }} className="text-center">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-24 h-1 bg-primary mx-auto mb-12 shadow-[0_0_20px_rgba(239,68,68,0.8)]"
          />

          <span className="block text-primary font-mono tracking-widest text-sm uppercase mb-8">
            &#9670; {t.quote.eyebrow} &#9670;
          </span>

          <div className="overflow-hidden">
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: "easeOut" }}
                  className={`font-serif font-black leading-none tracking-tight text-4xl md:text-6xl lg:text-7xl ${
                    i === words.length - 1 || i === words.length - 2
                      ? "text-primary drop-shadow-[0_0_30px_rgba(239,68,68,0.8)]"
                      : "text-white"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12"
          >
            <div className="w-12 h-px bg-primary/50 mx-auto mb-4" />
            <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">{t.quote.attribution}</p>
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(239,68,68,0.08), transparent 70%)", filter: "blur(40px)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
