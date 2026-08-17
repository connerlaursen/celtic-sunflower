import { env } from "cloudflare:workers";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { headers } from "next/headers";

export type CloudflareAccessUser = {
  displayName: string;
  email: string;
};

type AccessEnvironment = {
  POLICY_AUD?: string;
  TEAM_DOMAIN?: string;
};

let cachedIssuer = "";
let cachedKeySet: ReturnType<typeof createRemoteJWKSet> | null = null;

function accessConfiguration() {
  const runtime = env as typeof env & AccessEnvironment;
  const audience = runtime.POLICY_AUD?.trim() ?? "";
  const configuredDomain = runtime.TEAM_DOMAIN?.trim().replace(/\/$/, "") ?? "";
  const issuer = configuredDomain && !configuredDomain.startsWith("http")
    ? `https://${configuredDomain}`
    : configuredDomain;

  if (!audience || !issuer) return null;
  return { audience, issuer };
}

export async function getCloudflareAccessUser(): Promise<CloudflareAccessUser | null> {
  const configuration = accessConfiguration();
  if (!configuration) return null;

  const requestHeaders = await headers();
  const token = requestHeaders.get("cf-access-jwt-assertion");
  if (!token) return null;

  try {
    if (!cachedKeySet || cachedIssuer !== configuration.issuer) {
      cachedIssuer = configuration.issuer;
      cachedKeySet = createRemoteJWKSet(
        new URL(`${configuration.issuer}/cdn-cgi/access/certs`),
      );
    }

    const { payload } = await jwtVerify(token, cachedKeySet, {
      issuer: configuration.issuer,
      audience: configuration.audience,
    });
    const email = typeof payload.email === "string"
      ? payload.email.trim().toLowerCase()
      : "";
    if (!email) return null;

    return { displayName: email, email };
  } catch (error) {
    console.warn("Unable to validate Cloudflare Access identity", error);
    return null;
  }
}
