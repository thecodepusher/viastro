import https from "node:https";

const DEFAULT_URL = "https://rentacar-manager.com/client/viastro/api/";

function managerUrl(): string {
  const url = process.env.DATABASE_URL || DEFAULT_URL;

  // Trailing slash is required: without it the API 301-redirects and drops API_KEY,
  // then returns HTML ("API KEY not provided") which breaks res.json().
  return url.endsWith("/") ? url : `${url}/`;
}

function managerApiKey(): string {
  const key = process.env.MANAGER_API_KEY;
  if (!key) {
    throw new Error("MANAGER_API_KEY is not configured.");
  }
  return key;
}

/**
 * The manager API only accepts the header as uppercase API_KEY. fetch() on Node 26
 * uses HTTP/2, which lowercases header names, so this goes over HTTP/1.1 instead.
 */
export async function managerRequest(
  payload: Record<string, unknown>,
): Promise<Response> {
  const body = JSON.stringify(payload);
  const headers = {
    API_KEY: managerApiKey(),
    "Content-Type": "text/plain;charset=UTF-8",
    "Content-Length": Buffer.byteLength(body),
  };

  return new Promise((resolve, reject) => {
    const req = https.request(
      managerUrl(),
      { method: "POST", headers },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("error", reject);
        res.on("end", () =>
          resolve(
            new Response(Buffer.concat(chunks).toString("utf8"), {
              status: res.statusCode ?? 502,
            }),
          ),
        );
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}
