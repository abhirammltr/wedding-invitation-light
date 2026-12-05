export type RsvpEvent = "ceremony" | "reception";

export interface RsvpPayload {
  name: string;
  attending: "yes" | "no";
  events: RsvpEvent[];
  message: string;
}

export interface RsvpResult {
  success: boolean;
}

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResult> {
  if (!payload.name.trim()) {
    return { success: false };
  }

  try {
    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { success: res.ok };
  } catch {
    return { success: false };
  }
}
