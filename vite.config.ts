import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Inlines built CSS chunks directly into index.html to eliminate render-blocking stylesheet requests. */
function inlineBuiltCssPlugin(): Plugin {
  return {
    name: "inline-built-css",
    apply: "build",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      let nextHtml = html;

      for (const [fileName, asset] of Object.entries(ctx.bundle)) {
        if (
          fileName.endsWith(".css") &&
          asset.type === "asset" &&
          typeof asset.source === "string"
        ) {
          const escapedName = fileName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const linkPattern = new RegExp(
            `<link[^>]+rel=["']stylesheet["'][^>]+href=["'][^"']*${escapedName}["'][^>]*>`,
            "g"
          );
          nextHtml = nextHtml.replace(linkPattern, "");
          nextHtml = nextHtml.replace("</head>", `<style>${asset.source}</style>\n  </head>`);
          delete ctx.bundle[fileName];
        }
      }

      return nextHtml;
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), inlineBuiltCssPlugin()],
  build: {
    minify: "esbuild",
    target: "es2020",
    cssMinify: true,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes("vendor-motion") &&
            !dep.includes("vendor-scroll") &&
            !dep.includes("ScrollTrigger")
        ),
    },
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-scroll": ["gsap", "lenis"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
});
