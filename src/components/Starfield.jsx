import { useEffect, useRef } from "react";
import { useLenis } from "../hooks/LenisContext";

// Three depth layers: far stars barely move, near stars race past and
// stretch into streaks the faster you scroll. This is the "speed" of the
// portfolio made literal.
const LAYERS = [
  { count: 140, size: [0.4, 1.1], speed: 0.18, twinkle: 0.35, color: "245,243,238" },
  { count: 90, size: [0.8, 1.8], speed: 0.42, twinkle: 0.55, color: "180,220,255" },
  { count: 45, size: [1.2, 2.6], speed: 0.85, twinkle: 0.8, color: "255,180,210" },
];

function makeStars(count, width, height) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return stars;
}

export default function Starfield() {
  const canvasRef = useRef(null);
  const lenisRef = useLenis();
  const stateRef = useRef({ layers: [], scrollY: 0, prevScrollY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stateRef.current.layers = LAYERS.map((layer) => ({
        ...layer,
        stars: makeStars(layer.count, width, height * 1.2),
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    let raf;
    let t = 0;

    function frame() {
      t += 1;
      const lenis = lenisRef?.current;
      const scrollY = lenis ? lenis.animatedScroll : window.scrollY;
      const velocity = lenis ? lenis.velocity : 0;
      const speed = Math.min(Math.abs(velocity), 60); // clamp streak length

      ctx.clearRect(0, 0, width, height);

      // faint vignette so cards read clearly against the field
      const grad = ctx.createRadialGradient(
        width / 2, height * 0.4, 0,
        width / 2, height * 0.4, Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, "rgba(5,6,10,0)");
      grad.addColorStop(1, "rgba(2,2,3,0.5)");

      stateRef.current.layers.forEach((layer) => {
        layer.stars.forEach((star) => {
          // parallax: deeper layers drift slower, wrap around vertically
          const offset = (scrollY * layer.speed) % (height * 1.2);
          let y = (star.y - offset + height * 1.2 * 2) % (height * 1.2);
          const twinkle =
            0.55 + Math.sin(t * 0.02 + star.phase) * 0.45 * layer.twinkle;
          const alpha = Math.min(1, twinkle + speed * 0.01);

          ctx.beginPath();
          if (speed > 4) {
            // stretch into a streak proportional to scroll velocity/direction
            const dir = velocity > 0 ? 1 : -1;
            const len = Math.min(speed * layer.speed * 1.6, 70);
            ctx.strokeStyle = `rgba(${layer.color}, ${alpha})`;
            ctx.lineWidth = Math.max(star.r, layer.size[0]);
            ctx.moveTo(star.x, y);
            ctx.lineTo(star.x, y - len * dir);
            ctx.stroke();
          } else {
            const r = layer.size[0] + Math.random() * (layer.size[1] - layer.size[0]) * 0;
            const radius = (layer.size[0] + layer.size[1]) / 2;
            ctx.fillStyle = `rgba(${layer.color}, ${alpha})`;
            ctx.arc(star.x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      });

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [lenisRef]);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
