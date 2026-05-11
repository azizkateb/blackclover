import { motion } from "framer-motion";
import { FaTwitter, FaInstagram, FaYoutube, FaDiscord } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
  { icon: FaDiscord, href: "#", label: "Discord" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Footer() {
  const { t } = useLanguage();

  const navItems = [
    { label: t.nav.kingdom, href: "#kingdom" },
    { label: t.nav.powers, href: "#powers" },
    { label: t.nav.characters, href: "#characters" },
    { label: t.nav.story, href: "#story" },
    { label: t.nav.battle, href: "#battle" },
  ];

  const copyright = t.footer.copyright.replace("{year}", String(new Date().getFullYear()));

  return (
    <footer className="relative bg-black border-t border-white/8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(239,68,68,0.06),transparent_50%)] pointer-events-none" />
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(239,68,68,0.6), transparent)" }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants} className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-serif text-3xl font-black tracking-widest text-white">BLACK</span>
              <span className="font-serif text-3xl font-black tracking-widest text-primary drop-shadow-[0_0_12px_rgba(239,68,68,0.8)]">CLOVER</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{t.footer.tagline}</p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase()}`}
                  whileHover={{ scale: 1.2, boxShadow: "0 0 20px rgba(239,68,68,0.3)" }}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-primary/60 text-gray-500 hover:text-primary transition-all duration-300 rounded-sm"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">{t.footer.navigate}</h4>
            <ul className="space-y-2">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary text-sm uppercase tracking-wider font-medium transition-all duration-200 group flex items-center gap-2"
                    data-testid={`link-footer-${link.href.replace("#", "")}`}
                  >
                    <span className="w-4 h-px bg-gray-700 group-hover:bg-primary group-hover:w-6 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">{t.footer.enterKingdom}</h4>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">{t.footer.newsletterSub}</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 bg-zinc-900/80 border border-white/10 focus:border-primary/60 text-white text-sm px-4 py-2 outline-none placeholder-gray-600 rounded-sm transition-colors duration-200"
                data-testid="input-email-subscribe"
              />
              <motion.button
                className="px-4 py-2 bg-primary text-white text-sm font-bold uppercase tracking-wider rounded-sm shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="button-subscribe"
              >
                {t.footer.joinBtn}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-white/8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-600 text-xs font-mono">{copyright}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs font-mono uppercase tracking-wider transition-colors" data-testid="link-privacy">
              {t.footer.privacy}
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs font-mono uppercase tracking-wider transition-colors" data-testid="link-terms">
              {t.footer.terms}
            </a>
            <div className="flex items-center gap-2">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-primary"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-primary text-xs font-mono uppercase tracking-wider">{t.footer.online}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
