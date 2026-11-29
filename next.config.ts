import type { NextConfig } from "next";

// STATIC_EXPORT=1 → build a pure static demo bundle for GitHub Pages:
// - output:"export" writes a fully static site to `out/`
// - basePath matches the Pages project path (https://<user>.github.io/zabanandan/)
// - isolated distDir so the export build never clobbers the dev server's .next
// - NEXT_PUBLIC_DEMO=1 (set by build script) switches the client to the
//   localStorage demo backend — static hosts have no API/DB (honest demo).
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath: process.env.PAGES_BASE_PATH || "/zabanandan",
      assetPrefix: process.env.PAGES_BASE_PATH || "/zabanandan",
      distDir: ".next-export",
      trailingSlash: true,
      images: { unoptimized: true },
      typescript: { ignoreBuildErrors: true },
      reactStrictMode: false,
    }
  : {
      output: "standalone",
      /* config options here */
      typescript: {
        ignoreBuildErrors: true,
      },
      reactStrictMode: false,
    };

export default nextConfig;
