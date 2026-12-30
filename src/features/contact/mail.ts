import { profile } from "@/content/profile";
import { serverEnv } from "@/lib/env";

import type { ContactMessage } from "./schema";

/**
 * The only file that knows about Resend. Without a verified domain it only delivers to the address
 * of the account, and only from this sender.
 */
export async function deliver({ name, email, message }: ContactMessage): Promise<boolean> {
  const { RESEND_API_KEY } = serverEnv();
  if (!RESEND_API_KEY) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Web <onboarding@resend.dev>",
        to: [profile.email],
        reply_to: email,
        subject: `Contacto web: ${name}`,
        text: `${message}\n\n${name} <${email}>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // The status only: the message and the address of the sender stay out of the logs.
    if (!response.ok) console.error("Contact mail rejected with status", response.status);
    return response.ok;
  } catch {
    console.error("Contact mail could not reach the provider");
    return false;
  }
}
