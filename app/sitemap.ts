import type { MetadataRoute } from "next";
import { source } from "@/lib/source";

// docs.amerta.io/sitemap.xml: the home page and every page of the docs, at the address each page names as its
// own (its canonical), with characters outside plain English encoded as a sitemap asks. The two generated index pages the sidebar hides are left out.
const SITE = "https://docs.amerta.io";
const HIDDEN = ["/documentation/modules.md", "/documentation/README.md"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = source
        .getPages()
        .filter((page) => !HIDDEN.includes(page.url) && page.slugs.join("/").toLowerCase() !== "readme.md")
        .map((page) => ({ url: SITE + encodeURI(page.url), priority: page.url.startsWith("/guides/") ? 0.8 : 0.5 }));
    return [{ url: SITE + "/", priority: 1 }, ...pages];
}
