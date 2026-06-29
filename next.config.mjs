// When NEXT_PUBLIC_STATIC=1 the app is built as a fully static export for
// GitHub Pages (served from a project subpath, no Node server). In that mode
// the AI Agent Layer runs client-side in deterministic mock mode, since Pages
// cannot run the server-side route handlers or call the Claude API.
const isStatic = process.env.NEXT_PUBLIC_STATIC === "1";
const basePath = isStatic ? "/Catalyze360" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "@anthropic-ai/sdk"],
  },
  ...(isStatic
    ? {
        output: "export",
        basePath,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : {}),
};

export default nextConfig;
