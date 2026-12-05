import { useState } from "react";
import type { FormEvent } from "react";
import { Check } from "lucide-react";
import { Vine } from "../vine/Vine";
import { SectionHeading } from "../ui/SectionHeading";
import { cn } from "../../utils/cn";
import { submitRsvp } from "../../data/rsvpService";
import type { RsvpEvent, RsvpPayload } from "../../data/rsvpService";

type Status = "idle" | "submitting" | "success" | "error";

const EVENT_OPTIONS: { id: RsvpEvent; label: string; sub: string }[] = [
  { id: "ceremony", label: "Wedding Ceremony", sub: "12 April · 11:15 AM" },
  { id: "reception", label: "Reception", sub: "14 April · 5:00 PM" },
];

export function RSVPSection() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<RsvpPayload["attending"] | null>(null);
  const [events, setEvents] = useState<Set<RsvpEvent>>(new Set());
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const toggleEvent = (id: RsvpEvent) => {
    setEvents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectAttending = (value: RsvpPayload["attending"]) => {
    setAttending(value);
    if (value === "no") setEvents(new Set());
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || !attending) return;

    setStatus("submitting");
    const result = await submitRsvp({
      name: trimmedName,
      attending,
      events: attending === "yes" ? Array.from(events) : [],
      message: message.trim(),
    });
    setStatus(result.success ? "success" : "error");
  };

  return (
    <section id="rsvp" className="relative px-6 py-[clamp(4rem,9vw,7.5rem)]">
      <Vine
        template="M82,0 C70,14 54,22 58,34 C62,46 38,54 42,66 C46,78 54,88 50,100"
        leaves={[
          { x: 59, y: 30, rot: 15 },
          { x: 41, y: 70, rot: -20 },
        ]}
      />
      <div className="relative z-10 mx-auto max-w-[1080px]">
        <SectionHeading
          eyebrow="Respond"
          title="Will You Join Us?"
          lede="We'd love to know if you'll be celebrating with us, and we'll happily save you a seat."
          center
          className="mb-10"
        />

        <div className="mx-auto max-w-[560px] rounded-[22px] border border-line bg-surface p-[clamp(2rem,4vw,3rem)] shadow-[0_24px_60px_-34px_rgba(38,45,25,0.45)]">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 text-center">
              <Check className="text-moss" size={40} strokeWidth={1.6} />
              <h3 className="text-[1.4rem]">Thank you, {name.trim() || "friend"}!</h3>
              <p className="text-[0.95rem] text-ink-soft">
                Your response has been noted with love. We can't wait to celebrate with you.
              </p>
              <p className="font-mono text-[0.72rem] text-ink-soft">
                INSERT INTO guest_list VALUES (you) -- 1 row inserted
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-6 flex flex-col gap-2">
                <label htmlFor="rsvp-name" className="text-[0.85rem] font-semibold text-ink">
                  Full name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-line bg-paper px-4 py-3.5 font-sans text-base text-ink placeholder:text-ink-faint focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss focus-visible:outline-offset-2"
                />
              </div>

              <div className="mb-6 flex flex-col gap-2">
                <label className="text-[0.85rem] font-semibold text-ink">
                  Attending? <span className="font-mono text-[0.75rem] font-normal text-ink-faint">// pick one</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { value: "yes" as const, label: "Joyfully accepts" },
                      { value: "no" as const, label: "Regretfully declines" },
                    ]
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => selectAttending(opt.value)}
                      aria-pressed={attending === opt.value}
                      className={cn(
                        "rounded-xl border-[1.5px] px-3 py-3 text-center text-[0.88rem] font-semibold transition-all",
                        attending === opt.value
                          ? "border-moss bg-moss-tint text-moss-deep"
                          : "border-line bg-paper text-ink-soft"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "overflow-hidden transition-[max-height,opacity,margin-bottom] duration-[400ms]",
                  attending === "yes" ? "mb-6 max-h-[220px] opacity-100" : "mb-0 max-h-0 opacity-0"
                )}
              >
                <label className="mb-2 block text-[0.85rem] font-semibold text-ink">
                  Joining us for <span className="font-mono text-[0.75rem] font-normal text-ink-faint">// pick all that apply</span>
                </label>
                <div className="flex flex-col gap-2.5">
                  {EVENT_OPTIONS.map((opt) => {
                    const checked = events.has(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-xl border-[1.5px] px-3.5 py-3 transition-colors",
                          checked ? "border-moss bg-moss-tint" : "border-line"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEvent(opt.id)}
                          className="h-[18px] w-[18px] shrink-0 accent-moss"
                        />
                        <span className="flex flex-col gap-0.5 text-[0.9rem] font-semibold text-ink">
                          {opt.label}
                          <small className="text-[0.78rem] font-normal text-ink-soft">{opt.sub}</small>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="mb-6 flex flex-col gap-2">
                <label htmlFor="rsvp-message" className="text-[0.85rem] font-semibold text-ink">
                  Message <span className="font-mono text-[0.75rem] font-normal text-ink-faint">// optional</span>
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your blessing or well wishes..."
                  className="resize-y rounded-xl border border-line bg-paper px-4 py-3.5 font-sans text-base text-ink placeholder:text-ink-faint focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss focus-visible:outline-offset-2"
                />
              </div>

              {status === "error" && (
                <p className="mb-4 text-sm text-ink-soft">Something went wrong sending that — please try again.</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-moss px-7 py-3.5 text-center font-sans text-sm font-semibold text-white transition-colors hover:bg-moss-deep disabled:opacity-70"
              >
                {status === "submitting" ? "Sending…" : "Send RSVP"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
