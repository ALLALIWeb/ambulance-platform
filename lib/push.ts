import "server-only";
import { createSign } from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Notifications push via Firebase Cloud Messaging (API HTTP v1).
 * FCM livre aussi sur iOS si la clé APNs est configurée dans Firebase.
 * Variable : FIREBASE_SERVICE_ACCOUNT = contenu JSON du compte de service, encodé en base64.
 */
type ServiceAccount = { project_id: string; client_email: string; private_key: string };
let cached: { token: string; exp: number } | null = null;

function account(): ServiceAccount | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

async function accessToken(sa: ServiceAccount) {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(sa.private_key, "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
  });
  if (!r.ok) throw new Error(`FCM auth failed: ${r.status}`);
  const j = (await r.json()) as { access_token: string; expires_in: number };
  cached = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return j.access_token;
}

export type PushMessage = { title: string; body: string; url?: string };

/** Envoie une notification à tous les appareils des utilisateurs donnés. Ne lève jamais d'erreur. */
export async function sendPushToUsers(userIds: string[], msg: PushMessage) {
  const sa = account();
  if (!sa || userIds.length === 0) return { sent: 0, skipped: !sa };
  try {
    const supabase = createAdminClient();
    const { data } = await supabase.from("device_tokens").select("token").in("user_id", userIds);
    const tokens = (data ?? []).map((t) => t.token as string);
    if (!tokens.length) return { sent: 0 };
    const bearer = await accessToken(sa);
    let sent = 0;
    const dead: string[] = [];
    await Promise.all(tokens.map(async (token) => {
      const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
        method: "POST",
        headers: { Authorization: `Bearer ${bearer}`, "content-type": "application/json" },
        body: JSON.stringify({
          message: {
            token,
            notification: { title: msg.title, body: msg.body },
            data: { url: msg.url ?? "" },
            android: { priority: "high", notification: { channel_id: "default", sound: "default" } },
            apns: { payload: { aps: { sound: "default" } } },
          },
        }),
      });
      if (r.ok) sent++;
      else if (r.status === 404 || r.status === 400) dead.push(token);
    }));
    if (dead.length) await supabase.from("device_tokens").delete().in("token", dead);
    return { sent };
  } catch (e) {
    console.error("push error", e);
    return { sent: 0, error: true };
  }
}
