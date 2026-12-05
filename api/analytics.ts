import { getSql } from "./_db";

export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

  let body: { kind?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid json" }, 400);
  }

  const kind = body.kind;
  if (kind !== "pageview" && kind !== "scroll_bottom") {
    return json({ error: "invalid payload" }, 400);
  }

  try {
    const sql = getSql();
    await sql`insert into analytics_events (kind) values (${kind})`;
    return json({ success: true });
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "server error" }, 500);
  }
}
