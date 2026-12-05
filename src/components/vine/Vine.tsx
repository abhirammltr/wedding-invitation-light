import { useEffect, useRef } from "react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "../../utils/gsapSetup";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export interface VineLeaf {
  /** Position as a percent (0-100) of the vine's own section box. */
  x: number;
  y: number;
  rot: number;
}

interface VineProps {
  /**
   * SVG path `d`, authored as percentages (0-100) of the section's own
   * width/height, e.g. "M50,0 C38,18 60,30 46,42 ... 82,100". Converted to
   * real pixel coordinates at runtime against the section's measured box —
   * deliberately NOT stretched via a shared viewBox + preserveAspectRatio,
   * because that combination breaks stroke-dasharray into disconnected
   * segments under GSAP's scrub-driven strokeDashoffset tween.
   */
  template: string;
  leaves?: VineLeaf[];
  className?: string;
}

/** Percent-template numbers alternate x,y,x,y... scale each by w or h. */
function scaleTemplate(d: string, w: number, h: number): string {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => {
    const scaled = i % 2 === 0 ? (Number(n) / 100) * w : (Number(n) / 100) * h;
    i++;
    return String(Math.round(scaled * 100) / 100);
  });
}

export function Vine({ template, leaves = [], className }: VineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    if (!svg || !path) return;
    const section = svg.closest("section");
    if (!section) return;

    const leafEls = Array.from(svg.querySelectorAll<SVGGElement>(".vine-leaf"));

    function layout() {
      const rect = section!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) return;

      svg!.setAttribute("viewBox", `0 0 ${w} ${h}`);
      path!.setAttribute("d", scaleTemplate(template, w, h));

      leafEls.forEach((el, idx) => {
        const leaf = leaves[idx];
        if (!leaf) return;
        const x = (leaf.x / 100) * w;
        const y = (leaf.y / 100) * h;
        el.setAttribute("transform", `translate(${x},${y}) rotate(${leaf.rot}) scale(.9)`);
      });
    }

    layout();

    let st: ScrollTrigger | undefined;
    if (!reducedMotion) {
      ensureGsapRegistered();
      const len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      gsap.set(path, { strokeDashoffset: len });
      st = ScrollTrigger.create({
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.3,
        onUpdate: (self) => {
          path!.style.strokeDashoffset = String(len * (1 - self.progress));
        },
        onRefreshInit: layout,
      });
    }

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (!reducedMotion) {
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        st?.refresh();
      }
    });
    resizeObserver.observe(section);

    return () => {
      resizeObserver.disconnect();
      st?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template, reducedMotion]);

  return (
    <svg
      ref={svgRef}
      className={className ?? "pointer-events-none absolute inset-0 h-full w-full"}
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        className="vine-path"
        fill="none"
        stroke="var(--color-moss)"
        strokeWidth={1.6}
        strokeLinecap="round"
        opacity={0.4}
      />
      {leaves.map((_, idx) => (
        <g className="vine-leaf" key={idx} opacity={0.75}>
          <path d="M4 20c8-1 14-7 15-16-9 1-15 7-15 16Z" fill="var(--color-moss-tint-deep)" />
        </g>
      ))}
    </svg>
  );
}
