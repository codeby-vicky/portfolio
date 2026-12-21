import { useEffect, useRef } from "react";
// Two ribbons of cubic contours. Only the containing layers move.
function contours(count, path) {
  return Array.from({ length: count }, (_, i) => path(i / (count - 1))).join(" ");
}
const near = contours(
  51,
  (t) =>
    `M-60 ${490 + t * 310} C240 ${450 + t * 450} 390 ${900 - t * 90} 765 ${641 + t * 100} S1120 ${840 - t * 400} 1510 ${290 + t * 345}`,
);
const far = contours(
  36,
  (t) =>
    `M-60 ${630 + t * 260} C330 ${840 - t * 320} 565 ${432 + t * 430} 935 ${648 + t * 48} S1250 ${170 + t * 450} 1530 ${220 + t * 235}`,
);
export default function Landscape() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let inView = true;
    const sync = () => {
      el.style.setProperty("--motion", !document.hidden && inView ? "running" : "paused");
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div ref={ref} className="landscape" aria-hidden="true">
      <svg viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="ribbon">
            <stop stopColor="#7571ff" stopOpacity=".45" />
            <stop offset=".24" stopColor="#7164ff" stopOpacity=".08" />
            <stop offset=".54" stopColor="#7964ff" />
            <stop offset=".78" stopColor="#587cff" />
            <stop offset="1" stopColor="#60dcff" />
          </linearGradient>
        </defs>
        <g stroke="url(#ribbon)" strokeWidth=".85">
          <path d={far} opacity=".36" />
          <path d={near} opacity=".76" />
        </g>
        {Array.from({ length: 62 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 521) % 1440}
            cy={(i * i * 313 + 59) % 785}
            r={i % 5 === 0 ? 1.8 : 0.9}
            fill="currentColor"
            opacity={(i * 521) % 1440 < 700 ? 0.12 : 0.18 + 0.09 * (i % 7)}
          />
        ))}
      </svg>
    </div>
  );
}
