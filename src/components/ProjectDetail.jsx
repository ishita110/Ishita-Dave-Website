import { AnimatePresence, motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import projects from "../data/projects";
import { closeProject } from "../store/slices/uiSlice";

export default function ProjectDetail() {
  const activeProjectId = useSelector((s) => s.ui.activeProjectId);
  const dispatch = useDispatch();
  const project = projects.find((p) => p.id === activeProjectId);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") dispatch(closeProject());
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dispatch]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => dispatch(closeProject())}
        >
          <motion.article
            className="detail-page"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="detail-page__close"
              onClick={() => dispatch(closeProject())}
              aria-label="Close"
            >
              ×
            </button>

            <span className="detail-page__coords font-mono">{project.coords}</span>
            <h2 className="detail-page__title">{project.title}</h2>
            <p className="detail-page__tagline">{project.tagline}</p>

            <p className="detail-page__desc">{project.description}</p>

            <ul className="detail-page__stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <a href={project.link} className="detail-page__link">
              Visit project
              <span aria-hidden="true">↗</span>
            </a>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
