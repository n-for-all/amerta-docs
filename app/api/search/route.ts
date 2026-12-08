import { createSearchAPI } from "fumadocs-core/search/server";
import { source } from "@/lib/source";

export const { GET } = createSearchAPI("advanced", {
    indexes: source
        .getPages()
        .map((page) => {
            if (!page.data || page.data.info?.fullPath?.includes("payload-types")) {
                return undefined;
            }
            return {
                title: page.data.title,
                description: page.data.description,
                url: page.url,
                id: page.url,
                structuredData: {
                    headings: page.data.structuredData?.headings || [],
                    contents: page.data.structuredData?.contents || [],
                },
            };
        })
        .filter(x => x !== undefined),
});
