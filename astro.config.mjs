// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// NOTE: `site` + `base` target GitHub Pages at vibe-code-tours.github.io/vibe-code-tours-site.
// When the custom domain (vibecode.tours) is live, set:
//   site: "https://vibecode.tours", base: "/"
// The link helper in src/i18n/utils.ts reads BASE_URL, so links adapt automatically.
// Fork previews are served from <owner>.github.io/<repo>/ and need that
// subpath as base; the vibe-code-tours org repo and local builds keep "/".
const [ghOwner, ghRepo] = (process.env.GITHUB_REPOSITORY ?? "/").split("/");
const forkBase = ghOwner && ghOwner !== "vibe-code-tours" ? `/${ghRepo}` : "/";

// Blog images are authored as `/blog/<github>/<file>` (see the blog guide).
// Markdown leaves root-absolute URLs untouched, so fork previews served under
// a subpath would request the images from the domain root instead of the repo.
// Prefix the configured base at render time so the same Markdown works at both
// `/` and `/<repo>/`.
/**
 * @returns {(tree: any) => void}
 */
const rehypeBaseBlogImages = () => {
  const base = forkBase.replace(/\/$/, "");
  return (tree) => {
    /**
     * @param {any} node
     */
    const walk = (node) => {
      if (
        node?.type === "element" &&
        node.tagName === "img" &&
        typeof node.properties?.src === "string" &&
        node.properties.src.startsWith("/blog/")
      ) {
        node.properties.src = `${base}${node.properties.src}`;
      }
      if (Array.isArray(node?.children)) node.children.forEach(walk);
    };
    walk(tree);
  };
};

export default defineConfig({
  site: "https://vibecode.tours",
  base: forkBase,
  trailingSlash: "ignore",
  markdown: {
    rehypePlugins: [rehypeBaseBlogImages],
  },
  redirects: {
    // Redirect destinations are not base-aware, so prefix them manually.
    "/gallery": `${forkBase.replace(/\/$/, "")}/projects/personal`,
    "/my/gallery": `${forkBase.replace(/\/$/, "")}/my/projects/personal`,
    // Blog is EN-only (single shell): MY chrome links here, locale toggle lands on redirect.
    "/my/blog": `${forkBase.replace(/\/$/, "")}/blog`,
    "/my/guide/blog": `${forkBase.replace(/\/$/, "")}/guide/blog`,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "my"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    tailwind(),
    sitemap({ filter: (page) => !page.includes("/repo-access") }),
  ],
});
