import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="about">
      <motion.div
        className="about__panel"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="eyebrow font-mono">TRANSMISSION LOG</p>
        <h2 className="section-title">About</h2>
        <p className="about__text">
          I'm a software engineer with a Bachelor's and Master's in Computer Science who enjoys turning ideas into polished products. I've built applications across the stack using React, Spring Boot, Node.js, Java, Python, PostgreSQL, AWS, Docker, and Kubernetes, and I enjoy learning whatever technology best fits the problem.
        </p>
        <p className="about__text">
          Outside of work, I'm constantly exploring new technologies, building side projects, and experimenting with AI, LLMs, and agentic systems. 
        </p>
        <p className="about__text">
          I also enjoy solving LeetCode challenges to sharpen my thinking and deepen my understanding of data structures and algorithms.        </p>
      </motion.div>
    </section>
  );
}
