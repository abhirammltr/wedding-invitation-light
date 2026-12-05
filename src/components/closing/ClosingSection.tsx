import { weddingConfig } from "../../data/weddingConfig";

export function ClosingSection() {
  return (
    <footer className="flex flex-col items-center gap-4 px-6 pt-16 pb-12 text-center">
      <a href="#top" className="flex items-baseline justify-center gap-1 font-display text-[1.4rem] text-moss-deep no-underline">
        <em className="font-display text-[1.05em] text-moss italic">{weddingConfig.bride.initial}</em>
        &nbsp;&amp;&nbsp;{weddingConfig.groom.initial}
      </a>
      <p className="font-script text-[1.7rem] text-moss-deep">{weddingConfig.closingMessage}</p>
      <p className="font-mono text-[0.72rem] tracking-[0.02em] text-ink-soft">
        100% test coverage &middot; 0 known bugs &middot; 1 soulmate
      </p>
      <p className="-mt-2 font-mono text-[0.72rem] tracking-[0.02em] text-ink-soft opacity-75">
        // made with care and zero merge conflicts
      </p>
    </footer>
  );
}
