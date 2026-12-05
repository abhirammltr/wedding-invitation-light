/**
 * Single source of truth for wedding content.
 * Replace placeholder values here — nothing else in the codebase should
 * hardcode names, dates, venue, or timing.
 */
export const weddingConfig = {
  bride: { name: "Bhavya Krishna", initial: "B" },
  groom: { name: "Abhiram V V", initial: "A" },
  monogram: "B & A",

  invitationMessage:
    "Two families, two hearts, and one beautiful beginning. We're getting married, and we would love for you to be there.",

  engagedDateISO: "2026-10-25T00:00:00+05:30",
  engagedDateDisplay: "25 Oct 2026",

  ceremony: {
    label: "Wedding",
    dateISO: "2027-04-12T11:15:00+05:30",
    dateDisplay: "12 April 2027",
    dayDisplay: "Monday",
    timeDisplay: "11:15 AM to 12:15 PM",
    timeLabel: "Muhurtham",
    venue: "Karthika Kalyana Mandapam",
    address: "Attukal, Thiruvananthapuram",
  },

  reception: {
    label: "Celebration",
    dateISO: "2027-04-14T17:00:00+05:30",
    dateDisplay: "14 April 2027",
    dayDisplay: "Wednesday",
    timeDisplay: "5:00 PM to 9:00 PM",
    timeLabel: "Evening",
    venue: "Sumangali Auditorium",
    address: "Melattur, Malappuram",
  },

  blessing: "With the blessings of our families",
  closingMessage: "With love, Bhavya & Abhiram",
} as const;

export type WeddingConfig = typeof weddingConfig;
