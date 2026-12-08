import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: "standalone" as const,
    reactStrictMode: true,
    trailingSlash: true,
    images: {
        unoptimized: true, // This stops the 'blocks/images' requirement during build
    },
    turbopack: {
        root: __dirname,
    },
    pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

export default withMDX(nextConfig); //
