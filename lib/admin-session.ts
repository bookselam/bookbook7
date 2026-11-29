const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function fromBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function signExpiry(expiry: string) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) throw new Error("ADMIN_PASSWORD is not configured.");

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(`peacebook-admin:${expiry}`),
  );
  return toBase64Url(new Uint8Array(signature));
}

export async function createAdminSessionToken() {
  const expiry = String(Math.floor(Date.now() / 1000) + SESSION_COOKIE_MAX_AGE);
  return `${expiry}.${await signExpiry(expiry)}`;
}

export async function verifyAdminSession(token?: string) {
  if (!token || !process.env.ADMIN_PASSWORD) return false;

  const [expiry, receivedSignature, extra] = token.split(".");
  if (!expiry || !receivedSignature || extra) return false;

  const expiryNumber = Number(expiry);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(expiryNumber) || expiryNumber <= now) return false;
  if (expiryNumber > now + SESSION_COOKIE_MAX_AGE + 60) return false;

  try {
    const expectedSignature = await signExpiry(expiry);
    if (expectedSignature.length !== receivedSignature.length) return false;
    let difference = 0;
    for (let index = 0; index < expectedSignature.length; index += 1) {
      difference |= expectedSignature.charCodeAt(index) ^ receivedSignature.charCodeAt(index);
    }
    return difference === 0;
  } catch {
    return false;
  }
}

export { SESSION_COOKIE_MAX_AGE };
