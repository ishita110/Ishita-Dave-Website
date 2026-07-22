// import { motion } from "framer-motion";
// import { useLenis, scrollToId } from "../hooks/LenisContext";

// const GALAXIES = [
//   {
//     id: "experience",
//     label: "Work Experience",
//     sub: "4 roles, one trajectory",
//     hue: "comet",
//     target: "#experience",
//   },
//   {
//     id: "work",
//     label: "Projects",
//     sub: "18 builds, still counting",
//     hue: "pink",
//     target: "#work",
//   },
// ];

// export default function GalaxySelect() {
//   const lenisRef = useLenis();

//   return (
//     <section id="galaxy-select" className="galaxy-select">
//       <p className="eyebrow font-mono">CHOOSE A DESTINATION</p>
//       <h2 className="section-title">Two galaxies, one pilot.</h2>
//       <p className="galaxy-select__sub">
//         Pick where to fly first — you can always warp to the other from the nav.
//       </p>

//       <div className="galaxy-grid">
//         {GALAXIES.map((g, i) => (
//           <motion.button
//             key={g.id}
//             className={`galaxy-card galaxy-card--${g.hue}`}
//             onClick={() => scrollToId(lenisRef, g.target)}
//             initial={{ opacity: 0, y: 40 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.4 }}
//             transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
//             whileHover="hover"
//           >
//             <span className="galaxy-card__disc" aria-hidden="true">
//               <motion.span
//                 className="galaxy-card__swirl"
//                 variants={{ hover: { scale: 1.08 } }}
//                 transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//               />
//               <span className="galaxy-card__core" />
//             </span>
//             <span className="galaxy-card__label">{g.label}</span>
//             <span className="galaxy-card__sub font-mono">{g.sub}</span>
//             <motion.span
//               className="galaxy-card__cta"
//               variants={{ hover: { gap: "0.85rem" } }}
//             >
//               Fly in <span aria-hidden="true">→</span>
//             </motion.span>
//           </motion.button>
//         ))}
//       </div>
//     </section>
//   );
// }
