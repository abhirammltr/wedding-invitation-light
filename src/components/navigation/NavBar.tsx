import { useState } from "react";
import { Menu } from "lucide-react";
import { weddingConfig } from "../../data/weddingConfig";

const LINKS = [
  { href: "#details", label: "Details" },
  { href: "#countdown", label: "Countdown" },
  { href: "#rsvp", label: "RSVP" },
];

function Brand() {
  return (
    <a href="#top" className="flex items-baseline gap-1 font-display text-xl text-moss-deep no-underline">
      <em className="font-display text-[1.05em] text-moss italic">{weddingConfig.bride.initial}</em>
      &nbsp;&amp;&nbsp;{weddingConfig.groom.initial}
    </a>
  );
}

export function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-paper/82 px-6 py-3.5 backdrop-blur-md">
      <Brand />

      <ul className="hidden list-none items-center gap-8 md:flex">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-sm font-semibold text-ink-soft no-underline transition-colors hover:text-moss-deep"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#rsvp"
        className="inline-flex items-center rounded-full bg-moss px-6 py-2.5 text-sm font-semibold text-white no-underline md:hidden"
      >
        RSVP
      </a>

      <button
        type="button"
        className="ml-3 inline-flex p-1.5 text-moss-deep md:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Menu size={22} />
      </button>

      {open && (
        <div className="absolute top-full right-0 left-0 flex flex-col gap-4 border-b border-line bg-surface px-6 py-4 shadow-[0_20px_40px_-28px_rgba(38,45,25,0.5)] md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-semibold text-ink-soft no-underline"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
