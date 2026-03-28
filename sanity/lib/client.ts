import "dotenv/config";
import { createClient, type SanityClient } from "next-sanity";

/**
 * Default: do not use Sanity's API CDN (apicdn.sanity.io). CDN reads count against a
 * separate quota; when it is exceeded, Sanity returns 402 plan_limit_reached and every
 * fetch fails — breaking SSR and client-side refetches site-wide.
 *
 * Re-enable after upgrading the plan: set NEXT_PUBLIC_SANITY_USE_CDN=true
 */
const useSanityCdn = process.env.NEXT_PUBLIC_SANITY_USE_CDN === "true";

const defaultProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const defaultDataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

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
              return await rawFetch(query, params ?? {}, options);
            }
            if (params !== undefined) {
              return await rawFetch(query, params);
            }
            return await rawFetch(query);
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

const baseClient = createClient({
  projectId: defaultProjectId,
  dataset: defaultDataset,
  apiVersion: "2024-01-01",
  useCdn: useSanityCdn,
  token: process.env.SANITY_API_TOKEN,
});

/** Shared Sanity client for the Next.js app (browser + server). */
export const client = withSafeFetch(baseClient);

/**
 * Extra read clients (e.g. no CDN) with the same safe fetch behaviour.
 */
export function createSanityReadClient(
  options: Pick<
    Parameters<typeof createClient>[0],
    "useCdn" | "perspective" | "token" | "apiVersion"
  > &
    Partial<Pick<Parameters<typeof createClient>[0], "projectId" | "dataset">>
): SanityClient {
  const instance = createClient({
    projectId: defaultProjectId,
    dataset: defaultDataset,
    apiVersion: "2024-01-01",
    useCdn: useSanityCdn,
    token: process.env.SANITY_API_TOKEN,
    ...options,
  });
  return withSafeFetch(instance);
}
