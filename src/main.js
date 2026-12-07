import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./style.css";
import "./scrollbar.css";

const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.15,
  smoothWheel: true,
  anchors: true,
  respectReducedMotion: false,
});
