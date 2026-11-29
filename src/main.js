import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./style.css";

const lenis = new Lenis({
  autoRaf: true, // Lenis runs its own requestAnimationFrame loop
  lerp: 0.15,
  smoothWheel: true,
  anchors: true,
  respectReducedMotion: false,
});
