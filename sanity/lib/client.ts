import { normalizeCMSLinks } from "@/lib/internal-links";
import "dotenv/config";
import { withRichTextProjection } from "@/lib/rich-text";
import { createClient, type SanityClient } from "next-sanity";

/**
 * Public reads use Sanity's API CDN (apicdn.sanity.io) by default so traffic counts
 * against the CDN quota (higher limit) instead of API Requests.
 *
 * Set NEXT_PUBLIC_SANITY_USE_CDN=false to force the main API + token (e.g. private
 * datasets or when CDN quota is exceeded).
 *
 * When CDN is on, we omit SANITY_API_TOKEN — authenticated requests never use the CDN,
 * so leaving the token on would negate CDN usage entirely.
 */
const useSanityCdn = process.env.NEXT_PUBLIC_SANITY_USE_CDN !== "false";

const defaultProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const defaultDataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

function tokenForReadClient(useCdn: boolean): string | undefined {
  if (useCdn) return undefined;
  return process.env.SANITY_API_TOKEN;
}

/**
 * Wraps client.fetch so network / quota / auth failures return null instead of throwing.
 * Prevents a single Sanity outage from taking down every page render.
 */
function withSafeFetch(clientInstance: SanityClient): SanityClient {
  const rawFetch = clientInstance.fetch.bind(clientInstance);
  return new Proxy(clientInstance, {
    get(target, prop, receiver) {
      if (prop === "fetch") {
        return async (
          query: string,
          params?: Record<string, unknown>,
          options?: Parameters<SanityClient["fetch"]>[2]
        ) => {
          try {
            if (options !== undefined) {
              return normalizeCMSLinks(await rawFetch(withRichTextProjection(query), params ?? {}, options));
            }
            if (params !== undefined) {
              return normalizeCMSLinks(await rawFetch(withRichTextProjection(query), params));
            }
            return normalizeCMSLinks(await rawFetch(withRichTextProjection(query)));
          } catch (error) {
            console.error("[sanity] fetch failed:", error);
            return null;
          }
        };
      }
      const value = Reflect.get(target, prop, receiver);
      return typeof value === "function"
        ? (value as (...args: unknown[]) => unknown).bind(target)
        : value;
    },
  }) as SanityClient;
}

const baseReadToken = tokenForReadClient(useSanityCdn);

const baseClient = createClient({
  projectId: defaultProjectId,
  dataset: defaultDataset,
  apiVersion: "2024-01-01",
  useCdn: useSanityCdn,
  ...(baseReadToken ? { token: baseReadToken } : {}),
});

/** Shared Sanity client for the Next.js app (browser + server). */
export const client = withSafeFetch(baseClient);

/**
 * Extra read clients (e.g. useCdn: false for freshest published data) with the same
 * safe fetch behaviour. Token is only attached when CDN is off, unless you pass
 * `token` explicitly.
 */
export function createSanityReadClient(
  options: Pick<
    Parameters<typeof createClient>[0],
    "useCdn" | "perspective" | "token" | "apiVersion"
  > &
    Partial<Pick<Parameters<typeof createClient>[0], "projectId" | "dataset">>
): SanityClient {
  const {
    useCdn: useCdnOption,
    token: tokenOption,
    perspective,
    apiVersion,
    projectId,
    dataset,
  } = options;

  const effectiveUseCdn = useCdnOption ?? useSanityCdn;
  const effectiveToken =
    tokenOption !== undefined
      ? tokenOption
      : tokenForReadClient(effectiveUseCdn);

  const instance = createClient({
    projectId: projectId ?? defaultProjectId,
    dataset: dataset ?? defaultDataset,
    apiVersion: apiVersion ?? "2024-01-01",
    useCdn: effectiveUseCdn,
    ...(perspective !== undefined ? { perspective } : {}),
    ...(effectiveToken ? { token: effectiveToken } : {}),
  });
  return withSafeFetch(instance);
}
