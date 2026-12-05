import { useEffect, useRef } from "react";
import { Vine } from "../vine/Vine";
import { weddingConfig } from "../../data/weddingConfig";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "../../utils/gsapSetup";

const LEAVES = [
  { style: { top: "18%", left: "10%" }, rot: -20, size: 34, delay: 0, fill: "#B9CDAE" },
  { style: { top: "70%", left: "14%" }, rot: 15, size: 26, delay: 1.5, fill: "#DCE6D1" },
  { style: { top: "22%", right: "11%" }, rot: 30, size: 30, delay: 0.8, fill: "#B9CDAE" },
  { style: { top: "66%", right: "8%" }, rot: -10, size: 22, delay: 2.2, fill: "#DCE6D1" },
];

export function OpeningSection() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || reducedMotion) return;

    ensureGsapRegistered();
    const st = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: 0.3,
      onUpdate: (self) => {
        const p = self.progress;
        const eased = p * (2 - p); // ease-out quad
        gsap.set(hero, {
          opacity: 1 - eased * 0.85,
          scale: 1 - eased * 0.1,
          y: -eased * 40,
          filter: eased > 0 ? `blur(${eased * 3}px)` : "none",
        });
      },
    });

    return () => st.kill();
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-dvh flex-col items-center justify-center gap-6 overflow-hidden px-6 py-14 text-center max-md:min-h-0 max-md:py-14"
    >
      <Vine
        template="M50,0 C38,18 60,30 46,42 C34,52 70,66 60,78 C52,88 86,92 82,100"
        leaves={[
          { x: 44, y: 36, rot: -25 },
          { x: 64, y: 72, rot: 20 },
        ]}
      />

      {LEAVES.map((leaf, idx) => (
        <span
          key={idx}
          className="leaf-float pointer-events-none absolute z-0 opacity-55"
          style={{ ...leaf.style, animationDelay: `${leaf.delay}s` }}
        >
          <svg width={leaf.size} height={leaf.size} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20c8-1 14-7 15-16-9 1-15 7-15 16Z" fill={leaf.fill} />
          </svg>
        </span>
      ))}

      <h1 className="relative z-10 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1.5 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.08]">
        {weddingConfig.bride.name}{" "}
        <span className="font-script px-[0.05em] text-[1.25em] text-moss">&amp;</span> {weddingConfig.groom.name}
      </h1>
      <p className="relative z-10 max-w-[62ch] text-[1.0625rem] text-ink-soft">{weddingConfig.invitationMessage}</p>
      <a
        href="#details"
        className="relative z-10 inline-flex items-center gap-2 rounded-full bg-moss px-7 py-3.5 font-sans text-sm font-semibold whitespace-nowrap text-white no-underline transition-[transform,box-shadow,background] duration-200 hover:bg-moss-deep hover:shadow-[0_10px_24px_-10px_rgba(38,45,25,0.35)] active:translate-y-px active:scale-[0.98]"
      >
        View Invitation
      </a>
    </section>
  );
}
