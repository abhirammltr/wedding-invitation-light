import { getSql } from "./_db";

export const config = { runtime: "edge" };

interface RsvpRow {
  created_at: string;
  name: string;
  attending: "yes" | "no";
  events: string[] | null;
  message: string | null;
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid json" }, 400);
  }

  if (body.username !== process.env.DASHBOARD_USERNAME || body.password !== process.env.DASHBOARD_PASSWORD) {
    return json({ error: "unauthorized" }, 401);
  }

  try {
    const sql = getSql();

    const [pageviewRow] = (await sql`
      select count(*)::int as count from analytics_events where kind = 'pageview'
    `) as { count: number }[];
    const [scrollRow] = (await sql`
      select count(*)::int as count from analytics_events where kind = 'scroll_bottom'
    `) as { count: number }[];
    const rsvpRows = (await sql`
      select created_at, name, attending, events, message from rsvps order by created_at desc
    `) as RsvpRow[];

    let attending = 0;
    let declined = 0;
    let attendingWedding = 0;
    let attendingReception = 0;

    for (const row of rsvpRows) {
      if (row.attending === "yes") {
        attending++;
        if (row.events?.includes("ceremony")) attendingWedding++;
        if (row.events?.includes("reception")) attendingReception++;
      } else {
        declined++;
      }
    }

    return json({
      pageViews: pageviewRow?.count ?? 0,
      scrolledToBottom: scrollRow?.count ?? 0,
      totalRsvps: rsvpRows.length,
      attending,
      declined,
      attendingWedding,
      attendingReception,
      responses: rsvpRows.map((r) => ({
        timestamp: r.created_at,
        name: r.name,
        attending: r.attending,
        events: (r.events ?? []).join(", "),
        message: r.message ?? "",
      })),
    });
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "server error" }, 500);
  }
}
