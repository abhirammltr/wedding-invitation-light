import { Calendar, Clock, MapPin } from "lucide-react";
import { Vine } from "../vine/Vine";
import { SectionHeading } from "../ui/SectionHeading";
import { weddingConfig } from "../../data/weddingConfig";

function EventColumn({
  tag,
  title,
  dateDisplay,
  dayDisplay,
  timeDisplay,
  timeLabel,
  venue,
  address,
}: {
  tag: string;
  title: string;
  dateDisplay: string;
  dayDisplay: string;
  timeDisplay: string;
  timeLabel: string;
  venue: string;
  address: string;
}) {
  return (
    <div className="flex flex-col gap-4 p-[clamp(2rem,4vw,3rem)]">
      <span className="font-mono text-[0.72rem] tracking-[0.12em] text-moss uppercase">{tag}</span>
      <h3 className="text-2xl">{title}</h3>

      <div className="flex items-start gap-3">
        <Calendar className="mt-0.5 shrink-0 text-moss" size={20} strokeWidth={1.6} />
        <div>
          <strong className="block text-[0.95rem]">{dateDisplay}</strong>
          <span className="text-[0.9rem] text-ink-soft">{dayDisplay}</span>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Clock className="mt-0.5 shrink-0 text-moss" size={20} strokeWidth={1.6} />
        <div>
          <strong className="block text-[0.95rem]">{timeDisplay}</strong>
          <span className="text-[0.9rem] text-ink-soft">{timeLabel}</span>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <MapPin className="mt-0.5 shrink-0 text-moss" size={20} strokeWidth={1.6} />
        <div>
          <strong className="block text-[0.95rem]">{venue}</strong>
          <span className="text-[0.9rem] text-ink-soft">{address}</span>
        </div>
      </div>
    </div>
  );
}

export function DetailsSection() {
  return (
    <section id="details" className="relative px-6 py-[clamp(4rem,9vw,7.5rem)]">
      <Vine
        template="M82,0 C70,14 50,22 54,34 C58,46 30,54 34,66 C38,78 14,88 18,100"
        leaves={[
          { x: 53, y: 30, rot: 15 },
          { x: 36, y: 70, rot: -20 },
        ]}
      />
      <div className="relative z-10 mx-auto max-w-[1080px]">
        <SectionHeading
          eyebrow="The Celebration"
          title="Where & When"
          lede="Every detail you need for the big day, and the evening after it."
          className="mb-12"
        />

        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-line bg-surface shadow-[0_20px_50px_-30px_rgba(38,45,25,0.45)] md:grid-cols-2">
          <div className="md:border-r md:border-line">
            <EventColumn
              tag="Ceremony"
              title={weddingConfig.ceremony.label}
              dateDisplay={weddingConfig.ceremony.dateDisplay}
              dayDisplay={weddingConfig.ceremony.dayDisplay}
              timeDisplay={weddingConfig.ceremony.timeDisplay}
              timeLabel={weddingConfig.ceremony.timeLabel}
              venue={weddingConfig.ceremony.venue}
              address={weddingConfig.ceremony.address}
            />
          </div>
          <div className="border-t border-line md:border-t-0">
            <EventColumn
              tag="Reception"
              title={weddingConfig.reception.label}
              dateDisplay={weddingConfig.reception.dateDisplay}
              dayDisplay={weddingConfig.reception.dayDisplay}
              timeDisplay={weddingConfig.reception.timeDisplay}
              timeLabel={weddingConfig.reception.timeLabel}
              venue={weddingConfig.reception.venue}
              address={weddingConfig.reception.address}
            />
          </div>
        </div>

        <p className="font-script mt-10 pb-1 text-center text-[1.6rem] text-moss-deep">{weddingConfig.blessing}</p>
      </div>
    </section>
  );
}
