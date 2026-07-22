import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow font-mono">OPEN CHANNEL</p>
        <h2 className="section-title">Let's talk</h2>
        <p className="contact__text">
          Have a role, a project, or just want to talk system design over
          coffee? My inbox is open — based in Mumbai | New York, happy to work across
          time zones.
        </p>
        <a href="mailto:ishitardave@gmail.com" className="contact__email">
          ishitardave@gmail.com
        </a>

        <div className="contact__links">
          <a href="https://github.com/ishita110" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ishitadave/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          {/* <a href="tel:+917977382305">+91 7977382305</a> */}
        </div>
      </motion.div>

      <footer className="footer font-mono">
        © {new Date().getFullYear()} — built with React, Redux &amp; a lot of stars.
      </footer>
    </section>
  );
}
