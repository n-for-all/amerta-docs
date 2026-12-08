// @ts-check
import { ReflectionKind, Application } from "typedoc";
import { MarkdownPageEvent } from "typedoc-plugin-markdown";
import { writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Convert camelCase to Title Case (e.g., addToCart -> Add To Cart, JSONParser -> JSON Parser)
 * @param {string} str
 * @returns {string}
 */
function camelToTitleCase(str) {
  return str
    .replace(/([a-z])([A-Z])/g, "$1 $2") // add space between lowercase and uppercase
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2") // add space before last uppercase in sequence before lowercase
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
}

/**
 * @param {import('typedoc-plugin-markdown').MarkdownApplication} app
 */
export function load(app) {
  // TypeDoc empties the output folder on every run, so write the sidebar tab definition back afterwards.
  app.renderer.postRenderAsyncJobs.push(async () => {
    const meta = { title: "Reference", description: "Generated from the source code", icon: "Code", root: true };
    await writeFile(path.join(app.options.getValue("out"), "meta.json"), JSON.stringify(meta, null, 2) + "\n");
  });
  app.converter.on("end", (context) => {
    const project = context.project;

    // Using ReflectionKind.All ensures we hit Modules, Namespaces, and Members
    const reflections = project.getReflectionsByKind(ReflectionKind.All);

    reflections.forEach((reflection) => {
      reflection.name = reflection.name.replace(/\[|\]/g, "").replace(/\((.*?)\)/g, "⟮$1⟯").trim();
    });
  });
  app.renderer.on(
    MarkdownPageEvent.BEGIN,
    /** @param {import('typedoc-plugin-markdown').MarkdownPageEvent} page */
    (page) => {
      console.log("Custom frontmatter plugin - page:", page.url, "model:", camelToTitleCase(page.model?.name || ""), "kind:", page.model?.kind);
      //   if (page.model?.kind == 64) {
      page.frontmatter = {
        // e.g add a title
        title: camelToTitleCase(page.model?.name || ""),
        // spread the existing frontmatter
        ...page.frontmatter,
      };
      //   }
      const titleTag = page.model.comment?.blockTags?.find((tag) => tag.tag === "@title");

      if (titleTag) {
        const customTitle = titleTag.content
          .map((c) => c.text)
          .join("")
          .trim();

        // 2. Override the frontmatter title (for Sidebar/SEO)
        page.frontmatter = {
          ...page.frontmatter,
          title: customTitle,
        };

        // 3. Override the model name (to change the H1 heading in the MD file)
        // This stops it from saying "Module: AI" and makes it say your custom title
        page.model.name = customTitle;
      }
    },
  );
}
