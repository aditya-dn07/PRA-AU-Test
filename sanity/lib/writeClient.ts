import "server-only";
import { createClient, type SanityDocumentStub } from "@sanity/client";

type SubmissionWriter = {
  create(document: SanityDocumentStub): Promise<unknown>;
};

const noOpWriter: SubmissionWriter = {
  create: async () => undefined,
};

let writer: SubmissionWriter | undefined;

export function getWriteClient(): SubmissionWriter {
  const token = process.env.SANITY_WRITE_TOKEN || process.env.SANITY_API_TOKEN;
  if (!token) return noOpWriter;

  if (!writer) {
    writer = createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset:
        process.env.SANITY_SUBMISSIONS_DATASET ||
        process.env.NEXT_PUBLIC_SANITY_DATASET,
      token,
      apiVersion: "2024-01-01",
      useCdn: false,
      timeout: 3000,
      maxRetries: 0,
    });
  }

  return writer;
}
