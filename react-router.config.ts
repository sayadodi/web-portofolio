import type { Config } from "@react-router/dev/config";

export default {
  // Static build: no runtime server. Every route is written to HTML at build time.
  ssr: false,
  async prerender({ getStaticPaths }) {
    // Dynamic import inside prerender avoids making projects.ts a config-file
    // dependency that reloads React Router's dev config on every content edit.
    const { projects } = await import("./app/content/projects");
    return [...getStaticPaths(), ...projects.map((project) => `/projects/${project.slug}`)];
  },
} satisfies Config;
