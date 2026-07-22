import { AnimatePresence, motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import experience from "../data/experience";
import { closeExperience } from "../store/slices/uiSlice";

export default function ExperienceDetail() {
  const activeExperienceId = useSelector((s) => s.ui.activeExperienceId);
  const dispatch = useDispatch();
  const exp = experience.find((e) => e.id === activeExperienceId);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") dispatch(closeExperience());
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dispatch]);

  return (
    <AnimatePresence>
      {exp && (
        <motion.div
          className="detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => dispatch(closeExperience())}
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
              onClick={() => dispatch(closeExperience())}
              aria-label="Close"
            >
              ×
            </button>

            <span className="detail-page__coords font-mono">{exp.dates}</span>
            <h2 className="detail-page__title">{exp.company}</h2>
            <p className="detail-page__tagline">{exp.role}</p>

            <p className="detail-page__desc">{exp.summary}</p>

            <ul className="detail-page__highlights">
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
