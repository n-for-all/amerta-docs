// source.config.ts
import { defineDocs, defineConfig, applyMdxPreset } from "fumadocs-mdx/config";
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
    // Collection-level options replace Fumadocs' defaults, so apply the preset
    // explicitly to keep GFM tables, code highlighting and heading anchors.
    mdxOptions: applyMdxPreset({
      format: "mdx"
    })
  }
});
var source_config_default = defineConfig();
export {
  source_config_default as default,
  docs
};
