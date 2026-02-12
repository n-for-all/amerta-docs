import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import defaultComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultComponents,
    // [!code ++]
    img: (props) => {
      // Check if it's an external image (like Shields.io)
      const isExternal = props.src?.startsWith("http");

      if (isExternal) {
        // Use standard HTML img for external badges to skip width/height requirements
        // eslint-disable-next-line @next/next/no-img-element
        return <img {...(props as any)} className="inline-block mr-1" />;
      }

      // Use ImageZoom for internal/local images
      return <ImageZoom {...(props as any)} />;
    },
    ...components,
  };
}
