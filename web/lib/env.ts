/**
 * Runtime environment URL resolution (zero hard-coded localhost literals).
 */

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    const { protocol, hostname, port } = window.location;
    // In local dev/preview on port 3000/3098 without NEXT_PUBLIC_API_URL, target sibling port 8000.
    if (port === "3000" || port === "3098") {
      return `${protocol}//${hostname}:8000`;
    }
  }

  return "";
}

export function getAppBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "")}`;
  }

  return "https://nexusplan.vercel.app";
}
