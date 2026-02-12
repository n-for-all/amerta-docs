import { docs } from "fumadocs-mdx:collections/server";
import { loader } from "fumadocs-core/source";
import { lucideIconsPlugin } from "fumadocs-core/source/lucide-icons";

export const source = loader({
  baseUrl: "/",
  source: { ...docs.toFumadocsSource() },
  slugs: (file) => {
    // console.log("slugs:", file, (file.slugs || []).join('/'));
    // if (file.path === "documentation/app/layout/README.md") {
    //   return [];
    // }

    const segments = file.path.split("/");
    return segments.map((segment, index) => (index === segments.length - 1 ? segment : segment.toLowerCase()));
  },
  plugins: [lucideIconsPlugin()],
});
