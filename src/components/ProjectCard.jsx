import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useDispatch } from "react-redux";
import { openProject } from "../store/slices/uiSlice";

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const align = index % 2 === 0 ? "left" : "right";

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // The card starts far away (deep negative z, small, blurred, dim),
  // flies toward the viewer as you scroll it into view, sits "steady in
  // space" for a moment near z:0, then keeps coming -- passing overhead
  // and out toward the camera. This is the "we go in and in" flythrough.
  const z = useTransform(scrollYProgress, [0, 0.45, 0.6, 1], [-1800, 0, 0, 700]);
  const xDrift = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    align === "left" ? [-40, 0, 30] : [40, 0, -30]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0, 1, 1, 0]);
  const blur = useTransform(
    scrollYProgress,
    [0, 0.22, 0.5, 0.8, 1],
    ["10px", "2px", "0px", "1px", "6px"]
  );
  const rotateY = useTransform(
    scrollYProgress,
    [0, 1],
    align === "left" ? [10, -6] : [-10, 6]
  );

  return (
    <div className={`project-slot project-slot--${align}`} ref={ref}>
      <motion.article
        className="project-card"
        style={{ z, x: xDrift, opacity, filter: blur, rotateY }}
        animate={{ y: [0, -8, 0] }}
        transition={{
          y: { duration: 5 + (index % 4), repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="project-card__top">
          <span className="project-card__coords font-mono">{project.coords}</span>
          <span className="project-card__index font-mono">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__tagline">{project.tagline}</p>

        <ul className="project-card__stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <button
          className="project-card__open"
          onClick={() => dispatch(openProject(project.id))}
        >
          View log
          <span aria-hidden="true">→</span>
        </button>
      </motion.article>
    </div>
  );
}
