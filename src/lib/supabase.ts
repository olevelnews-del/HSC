/* Supabase — public client config + tiny REST helpers.
 *
 * NEXT_PUBLIC values: the URL and the ANON key are public by design —
 * the anon key grants nothing on its own; every table is behind Row
 * Level Security (see docs/supabase-schema.sql). The service_role key
 * must NEVER appear here or anywhere in the repo.
 *
 * Every helper in this file fails soft: on any network/HTTP error it
 * resolves to null / false and the site behaves exactly as it did
 * before Supabase was wired in. No fabricated numbers, ever.
 */

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  "https://wbrarvbyvgblqluveujs.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndicmFydmJ5dmdibHFsdXZldWpzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1NjYwMTEsImV4cCI6MjExMjE0MjAxMX0.Ca8AKrRFO8UAnB2O0MbOjuT28ftkmj4Rp5ktj_UVm3Y";

const DEVICE_KEY_STORAGE = "kinetics-device-key";

/** Persistent per-device key (localStorage uuid) used until accounts land. */
export function getDeviceKey(): string {
  try {
    let k = localStorage.getItem(DEVICE_KEY_STORAGE);
    if (!k) {
      k =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(DEVICE_KEY_STORAGE, k);
    }
    return k;
  } catch {
    return "device-unavailable";
  }
}

async function rest(
  path: string,
  init: RequestInit,
): Promise<Response | null> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      ...init,
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        ...(init.headers ?? {}),
      },
    });
    return res.ok ? res : null;
  } catch {
    return null;
  }
}

/** Gate-form lead -> students table (anon INSERT is the one write the
 *  RLS policy grants on this table). Fire-and-forget by design. */
export async function postStudentLead(lead: {
  name: string;
  school: string;
  mobile: string;
}): Promise<boolean> {
  const res = await rest("students", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(lead),
  });
  return res !== null;
}

export type PublicStats = {
  students_count: number;
  members_count: number;
  chapters_completed_count: number;
};

/** Aggregate counts only (public_stats view) — null when unreachable. */
export async function fetchPublicStats(): Promise<PublicStats | null> {
  const res = await rest("public_stats?select=*", { method: "GET" });
  if (!res) return null;
  try {
    const rows = (await res.json()) as PublicStats[];
    return rows?.[0] ?? null;
  } catch {
    return null;
  }
}

/** Device-keyed chapter progress upsert (unique on device_key+chapter). */
export async function upsertChapterProgress(
  chapter: string,
  percent: number,
): Promise<boolean> {
  const res = await rest("chapter_progress?on_conflict=device_key,chapter", {
    method: "POST",
    headers: {
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify({
      device_key: getDeviceKey(),
      chapter,
      percent,
      updated_at: new Date().toISOString(),
    }),
  });
  return res !== null;
}
