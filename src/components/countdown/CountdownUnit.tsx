import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../utils/cn";

export function CountdownUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  const [ticking, setTicking] = useState(false);
  const prevRef = useRef(padded);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (prevRef.current === padded) return;
    prevRef.current = padded;
    if (reducedMotion) return;
    setTicking(false);
    const id = requestAnimationFrame(() => setTicking(true));
    return () => cancelAnimationFrame(id);
  }, [padded, reducedMotion]);

  return (
    <div className="rounded-[22px] border border-line bg-surface px-2 py-5 text-center shadow-[0_16px_34px_-26px_rgba(38,45,25,0.4)]">
      <strong
        className={cn(
          "font-display block text-[clamp(1.8rem,4vw,2.6rem)] text-moss-deep tabular-nums transition-[transform,opacity] duration-300",
          ticking && "animate-[tick-pulse_0.4s_ease]"
        )}
      >
        {padded}
      </strong>
      <span className="font-mono text-[0.68rem] tracking-[0.1em] text-ink-soft uppercase">{label}</span>
    </div>
  );
}
