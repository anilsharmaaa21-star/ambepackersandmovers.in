import { site } from "@/data/site";

/**
 * Sends a website lead to Web3Forms, which emails it to site.email instantly.
 * Must run in the browser: the free Web3Forms plan rejects server-side submissions.
 */
export async function sendLead(subject: string, fields: Record<string, string>): Promise<boolean> {
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(fields)) if (v) data[k] = v;

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: site.web3formsKey,
        subject,
        from_name: `${site.name} Website`,
        ...data,
        Page: typeof window !== "undefined" ? window.location.href : site.url,
      }),
    });
    const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
    return res.ok && json?.success === true;
  } catch {
    return false;
  }
}
