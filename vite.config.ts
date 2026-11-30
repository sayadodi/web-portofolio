import fs from "node:fs";
import path from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

/**
 * Mirrors vercel.json (`cleanUrls: true` + `__spa-fallback.html` rewrite) during
 * `vite preview` so prerendered routes like `/projects` and `/certificates` serve
 * their own prerendered HTML instead of falling back to home `index.html`.
 */
function staticCleanUrlsPreview(): Plugin {
  return {
    name: "static-clean-urls-preview",
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, "build/client");
      server.middlewares.use((req, _res, next) => {
        if (!req.url || (req.method !== "GET" && req.method !== "HEAD")) {
          return next();
        }
        const [pathname, query] = req.url.split("?");
        if (!pathname || pathname === "/" || path.extname(pathname)) {
          return next();
        }

        const cleanPath = pathname.replace(/^\/+|\/+$/g, "");
        const prerendered = path.join(outDir, cleanPath, "index.html");
        if (fs.existsSync(prerendered)) {
          req.url = `/${cleanPath}/index.html${query ? `?${query}` : ""}`;
          return next();
        }

        const spaFallback = path.join(outDir, "__spa-fallback.html");
        if (fs.existsSync(spaFallback)) {
          req.url = `/__spa-fallback.html${query ? `?${query}` : ""}`;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), staticCleanUrlsPreview()],
  resolve: {
    tsconfigPaths: true,
  },
});
