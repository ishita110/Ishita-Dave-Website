import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import experience from "../data/experience";
import { openExperience } from "../store/slices/uiSlice";

export default function ExperienceGalaxy() {
  const dispatch = useDispatch();

  return (
    <section id="experience" className="flight-log">
      <div className="flight-log__intro">
        <p className="eyebrow font-mono">FIELD LOG</p>
        <h2 className="section-title">Work experience</h2>
        <p className="flight-log__hint">
          A flight log of roles, most recent first. Open one to read the full report.
        </p>
      </div>

      <div className="flight-log__track">
        <span className="flight-log__pulse" aria-hidden="true" />

        {experience.map((exp, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          return (
            <div key={exp.id} className={`flight-log__entry flight-log__entry--${side}`}>
              <button
                className="flight-log__marker"
                style={{ "--planet-color": `rgb(${exp.color})` }}
                onClick={() => dispatch(openExperience(exp.id))}
                aria-label={`Open ${exp.company}`}
              />

              <motion.button
                className="flight-log__card"
                onClick={() => dispatch(openExperience(exp.id))}
                initial={{ opacity: 0, x: side === "left" ? -40 : 40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="flight-log__dates font-mono">{exp.dates}</span>
                <h3 className="flight-log__company">{exp.company}</h3>
                <p className="flight-log__role">{exp.role}</p>
                <p className="flight-log__summary">{exp.summary}</p>
                <span className="flight-log__cta">
                  Read mission log <span aria-hidden="true">→</span>
                </span>
              </motion.button>
            </div>
          );
        })}
      </div>
    </section>
  );
}