export interface RsvpResponseRow {
  timestamp: string;
  name: string;
  attending: "yes" | "no";
  events: string;
  message: string;
}

export interface DashboardStats {
  pageViews: number;
  scrolledToBottom: number;
  totalRsvps: number;
  attending: number;
  declined: number;
  attendingWedding: number;
  attendingReception: number;
  responses: RsvpResponseRow[];
}

/**
 * The username/password are checked server-side in api/dashboard.ts against
 * env vars — never compared against a hardcoded value in this client
 * bundle, since anything in here is visible to anyone who opens devtools.
 */
export async function fetchDashboardStats(username: string, password: string): Promise<DashboardStats> {
  const res = await fetch("/api/dashboard", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (res.status === 401) {
    throw new Error("Incorrect username or password.");
  }
  if (!res.ok) {
    throw new Error("Something went wrong talking to the server.");
  }

  return (await res.json()) as DashboardStats;
}
