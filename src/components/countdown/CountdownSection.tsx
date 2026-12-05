import { Vine } from "../vine/Vine";
import { SectionHeading } from "../ui/SectionHeading";
import { CountdownUnit } from "./CountdownUnit";
import { useCountdown } from "../../hooks/useCountdown";
import { weddingConfig } from "../../data/weddingConfig";

export function CountdownSection() {
  const countdown = useCountdown(weddingConfig.ceremony.dateISO);

  const start = new Date(weddingConfig.engagedDateISO).getTime();
  const target = new Date(weddingConfig.ceremony.dateISO).getTime();
  const totalMs = target - start;
  const remainingMs =
    (countdown.days * 86400 + countdown.hours * 3600 + countdown.minutes * 60 + countdown.seconds) * 1000;
  const pct = countdown.isComplete ? 100 : Math.min(100, Math.max(0, ((totalMs - remainingMs) / totalMs) * 100));

  return (
    <section id="countdown" className="relative bg-paper-deep px-6 py-[clamp(4rem,9vw,7.5rem)]">
      <Vine
        template="M18,0 C30,14 50,22 46,34 C42,46 70,54 66,66 C62,78 86,88 82,100"
        leaves={[
          { x: 47, y: 30, rot: -15 },
          { x: 64, y: 70, rot: 20 },
        ]}
      />
      <div className="relative z-10 mx-auto flex max-w-[1080px] flex-col items-center gap-10">
        <SectionHeading eyebrow='def time_until("forever"):' title="Counting Down to Forever" center />

        {countdown.isComplete ? (
          <div className="flex flex-col items-center gap-2 text-center">
            <h3 className="text-2xl">We said I do. 🎉</h3>
            <p className="font-mono text-[0.8rem] text-ink-soft">COMMIT; -- forever, no rollbacks</p>
          </div>
        ) : (
          <div className="grid w-full max-w-[560px] grid-cols-4 gap-4">
            <CountdownUnit value={countdown.days} label="Days" />
            <CountdownUnit value={countdown.hours} label="Hours" />
            <CountdownUnit value={countdown.minutes} label="Minutes" />
            <CountdownUnit value={countdown.seconds} label="Seconds" />
          </div>
        )}

        <div className="w-full max-w-[560px]">
          <div className="mb-2 flex justify-between font-mono text-[0.78rem] text-ink-soft">
            <span>Engaged &middot; {weddingConfig.engagedDateDisplay}</span>
            <span>Married &middot; {weddingConfig.ceremony.dateDisplay}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-moss-tint">
            <div className="h-full rounded-full bg-moss transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
