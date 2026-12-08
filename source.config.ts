import { defineDocs, defineConfig, applyMdxPreset } from "fumadocs-mdx/config";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content",
  docs: {
    schema: z.object({
      title: z.string().default(""),
      description: z.string().optional(),
    }),
    files: [
      "**/*.{md,mdx}",
      "!**/app/layout/README",
    ],
    // Collection-level options replace Fumadocs' defaults, so apply the preset
    // explicitly to keep GFM tables, code highlighting and heading anchors.
    mdxOptions: applyMdxPreset({
      format: "mdx",
    }),
  },
});

export default defineConfig();
