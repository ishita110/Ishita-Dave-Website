import { motion } from "framer-motion";
import { useLenis, scrollToId } from "../hooks/LenisContext";

export default function Hero() {
  const lenisRef = useLenis();

  return (
    <section id="hero" className="hero">
      <p className="hero__eyebrow font-mono">
        TRANSMISSION ORIGIN · Mumbai, India | New York, USA
      </p>

      <motion.h1
        className="hero__title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        Ishita Dave
        <br />
        <span className="hero__title--accent">software engineer </span>
        
      </motion.h1>

      <motion.p
        className="hero__sub"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        building intelligent full-stack products and AI-powered workflows.
        <p>
        {'{'}more details and projects are parked below at their own coordinates
        scroll to fly through them{'}'}</p>
      </motion.p>

      <motion.a
        href="#work"
        className="hero__cta"
        onClick={(e) => {
          e.preventDefault();
          scrollToId(lenisRef, "#work");
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        Begin descent
        <span className="hero__cta-arrow">↓</span>
      </motion.a>
    </section>
  );
}
