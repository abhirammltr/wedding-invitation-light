import { getSql } from "./_db";

export const config = { runtime: "edge" };

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

  let body: { name?: unknown; attending?: unknown; events?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid json" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const attending = body.attending;
  const events = Array.isArray(body.events) ? body.events.filter((e) => e === "ceremony" || e === "reception") : [];
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || (attending !== "yes" && attending !== "no")) {
    return json({ error: "invalid payload" }, 400);
  }

  try {
    const sql = getSql();
    await sql`
      insert into rsvps (name, attending, events, message)
      values (${name}, ${attending}, ${events}, ${message || null})
    `;
    return json({ success: true });
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "server error" }, 500);
  }
}
