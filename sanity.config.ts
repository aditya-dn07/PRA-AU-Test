import "dotenv/config";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { codeInput } from "@sanity/code-input";
import { schemaTypes } from "./sanity/schemas";
import { structure } from "./sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;

if (!projectId || !dataset) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET environment variables"
  );
}

export default defineConfig({
  name: "default",
  title: "PRA Developments",

  /** Must match the Next.js route where `<NextStudio />` is mounted (`app/(studio)/structure/...`). */
  basePath: "/structure",

  projectId,
  dataset,

  plugins: [structureTool({ structure }), visionTool(), codeInput()],

  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev,
      {
        id: "seo-developer-page",
        title: "Developer page (e.g. Perth Townhouse Developers)",
        schemaType: "seoAndOtherPages",
        value: { pageVariant: "developer" },
      },
      {
        id: "seo-sales-page",
        title: "Sales page (e.g. Perth 2 Bedroom Properties)",
        schemaType: "seoAndOtherPages",
        value: { pageVariant: "forSale" },
      },
    ],
  },
});

