import { source } from '@/lib/source';
import { createSearchAPI } from 'fumadocs-core/search/server';

export const revalidate = false;

export const { staticGET: GET } = createSearchAPI('advanced', {
  indexes: source.getPages().map((page) => ({
    title: page.data.title,
    content: page.data.description ?? '',
    url: page.url,
    id: page.url,
    // Add a safety check for structuredData
    structuredData: page.data.structuredData ?? {
      headings: [],
      contents: [],
    },
  })),
});