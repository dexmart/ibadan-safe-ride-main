import { createHash, createHmac, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";

// Private storage for the /receipts tool: one login, one owner.
// Each save adds a new version, so an earlier version can be brought back.

export type Query = (text: string, params?: unknown[]) => Promise<Record<string, unknown>[]>;
type Config = { query: Query | null; password: string | undefined };

const COOKIE = "__Host-receipts";
const LOGIN_DAYS = 90;
const MAX_BYTES = 3_000_000;
const KEEP_VERSIONS = 200;
const KEEP_DAYS = 30; // The privacy page promises this. Deleted customers must not stay in old versions.
const MIN_PASSWORD = 10;
const TRIES_PER_PHONE = 8;
const TRIES_IN_TOTAL = 200;

const reply = (status: number, body: unknown, cookie?: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      ...(cookie && { "Set-Cookie": cookie }),
    },
  });

const same = (a: string, b: string) => {
  const hash = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
};

const isData = (value: unknown) => {
  const data = value as { version?: unknown; settings?: unknown; invoices?: unknown } | null;
  return Boolean(data && data.version === 1 && data.settings && typeof data.settings === "object" && Array.isArray(data.invoices));
};

export const createHandler = ({ query, password }: Config) => {
  if (!query || !password || password.length < MIN_PASSWORD) {
    return async (_request: Request) => reply(503, { error: "not_configured" });
  }

  // A new password makes a new key, and that logs out every phone.
  const key = scryptSync(password, "safety-plus-receipts", 32);
  const sign = (text: string) => createHmac("sha256", key).update(text).digest("base64url");
  const cookie = (value: string, seconds: number) =>
    `${COOKIE}=${value}; Path=/; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;
  const newLogin = () => {
    const expires = String(Date.now() + LOGIN_DAYS * 86_400_000);
    return cookie(`${expires}.${sign(expires)}`, LOGIN_DAYS * 86_400);
  };
  const isLoggedIn = (request: Request) => {
    const value = request.headers.get("cookie")?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
    const [expires, signature] = value?.split(".") ?? [];
    return Boolean(expires && signature && same(signature, sign(expires)) && Number(expires) > Date.now());
  };

  let tables: Promise<unknown> | undefined;
  const ready = () => {
    tables ??= (async () => {
      await query(`CREATE TABLE IF NOT EXISTS receipts_versions (
        revision integer PRIMARY KEY, save_id text NOT NULL, data jsonb NOT NULL, saved_at timestamptz NOT NULL DEFAULT now())`);
      await query("CREATE TABLE IF NOT EXISTS receipts_logins (visitor text NOT NULL, tried_at timestamptz NOT NULL DEFAULT now())");
    })().catch((error) => {
      tables = undefined;
      throw error;
    });
    return tables;
  };

  // Removes old versions, but never the newest one.
  const removeOld = () =>
    query(
      `DELETE FROM receipts_versions
       WHERE revision < (SELECT max(revision) FROM receipts_versions)
         AND (revision <= (SELECT max(revision) FROM receipts_versions) - $1::int
           OR saved_at < now() - make_interval(days => $2::int))`,
      [KEEP_VERSIONS, KEEP_DAYS]);

  const latest = async () => {
    const [row] = await query("SELECT revision, data FROM receipts_versions ORDER BY revision DESC LIMIT 1");
    return { revision: Number(row?.revision ?? 0), data: row?.data ?? null };
  };

  const login = async (request: Request, body: { password?: unknown }) => {
    const address = request.headers.get("x-real-ip") ?? "unknown";
    const visitor = sign(address).slice(0, 22);
    // Count the try before the check, so many tries at the same time do not get past the limit.
    await query("DELETE FROM receipts_logins WHERE tried_at < now() - interval '15 minutes'");
    await query("INSERT INTO receipts_logins (visitor) VALUES ($1)", [visitor]);
    const [count] = await query(
      "SELECT count(*)::int AS total, (count(*) FILTER (WHERE visitor = $1))::int AS mine FROM receipts_logins", [visitor]);
    if (Number(count.mine) > TRIES_PER_PHONE || Number(count.total) > TRIES_IN_TOTAL) return reply(429, { error: "too_many_tries" });
    if (typeof body.password !== "string" || !same(body.password.trim(), password.trim())) return reply(401, { error: "wrong_password" });
    await query("DELETE FROM receipts_logins WHERE visitor = $1", [visitor]);
    return reply(200, await latest(), newLogin());
  };

  const save = async (body: { data?: unknown; revision?: unknown; saveId?: unknown }) => {
    const { data, revision } = body;
    if (!isData(data) || !Number.isInteger(revision) || (revision as number) < 0) return reply(400, { error: "bad_data" });
    const saveId = typeof body.saveId === "string" ? body.saveId.slice(0, 64) : randomUUID();
    const next = (revision as number) + 1;
    // Saves only on top of the version the phone has, so one phone cannot erase the work of another.
    const added = await query(
      `INSERT INTO receipts_versions (revision, save_id, data)
       SELECT $1::int, $2::text, $3::jsonb
       WHERE $1::int = COALESCE((SELECT max(revision) FROM receipts_versions), 0) + 1
       ON CONFLICT DO NOTHING RETURNING revision`,
      [next, saveId, JSON.stringify(data)]);
    if (!added.length) {
      // The phone can repeat a save when the first answer was lost.
      const repeated = await query("SELECT 1 FROM receipts_versions WHERE revision = $1::int AND save_id = $2::text", [next, saveId]);
      if (!repeated.length) return reply(409, { error: "changed_elsewhere", ...(await latest()) });
    }
    await removeOld();
    return reply(200, { revision: next });
  };

  return async (request: Request) => {
    try {
      if (request.method === "GET") {
        if (!isLoggedIn(request)) return reply(401, { error: "login" });
        await ready();
        await removeOld();
        return reply(200, await latest(), newLogin());
      }

      // Only our own page can change something.
      const origin = request.headers.get("origin");
      const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
      if (!origin || new URL(origin).host !== host) return reply(403, { error: "wrong_origin" });
      if (request.method === "DELETE") return reply(200, {}, cookie("", 0));
      if (request.method === "PUT" && !isLoggedIn(request)) return reply(401, { error: "login" });

      const text = await request.text();
      if (text.length > MAX_BYTES) return reply(413, { error: "too_big" });
      let body: Record<string, unknown>;
      try {
        body = JSON.parse(text);
      } catch {
        return reply(400, { error: "bad_data" });
      }
      if (!body || typeof body !== "object") return reply(400, { error: "bad_data" });
      await ready();
      if (request.method === "POST") return await login(request, body);
      if (request.method === "PUT") return await save(body);
      return reply(405, { error: "method" });
    } catch (error) {
      console.error("receipts", error instanceof Error ? error.message : "unknown error");
      return reply(500, { error: "server" });
    }
  };
};
