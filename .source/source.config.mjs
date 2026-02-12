// source.config.ts
import { defineDocs, defineConfig } from "fumadocs-mdx/config";
import { z } from "zod";
var docs = defineDocs({
  dir: "content",
  docs: {
    schema: z.object({
      title: z.string().default(""),
      description: z.string().optional()
    }),
    files: [
      "**/*.{md,mdx}",
      "!**/app/layout/README"
    ],
    mdxOptions: {
      format: "mdx"
    }
  }
});
var source_config_default = defineConfig();
export {
  source_config_default as default,
  docs
};
