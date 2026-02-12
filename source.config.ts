import { defineDocs, defineConfig } from "fumadocs-mdx/config";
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
    mdxOptions: {
      format: "mdx",
    },
  },
});

export default defineConfig();
