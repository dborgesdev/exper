import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cpSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";

export default defineConfig({
  appType: "mpa",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "copy-production-assets",
      async writeBundle({ dir }) {
        for (const asset of [
          "images",
          "robots.txt",
          "sitemap.xml",
          "favicon.png",
        ]) {
          cpSync(resolve("public", asset), resolve(dir, asset), {
            recursive: true,
            filter: (source) =>
              asset !== "images" ||
              /^(?:images$|perfil-|mini-perfil-|aplicacao-|engenharia-|cena-|tecnologia-|marca-macro\.|logo\.|og\.)/.test(
                basename(source),
              ),
          });
        }
        cpSync(
          resolve("node_modules/@fontsource-variable/manrope/LICENSE"),
          resolve(dir, "manrope-OFL.txt"),
        );

        const renderer = await createServer({
          configFile: false,
          esbuild: { jsx: "automatic" },
          server: { middlewareMode: true, ws: false, watch: null },
        });
        try {
          const { render } = await renderer.ssrLoadModule("/src/prerender.tsx");
          const index = resolve(dir, "index.html");
          const html = readFileSync(index, "utf8");
          writeFileSync(
            index,
            html.replace(
              '<div id="root"></div>',
              () => `<div id="root">${render()}</div>`,
            ),
          );
        } finally {
          await renderer.close();
        }
      },
    },
  ],
  build: { copyPublicDir: false },
  preview: { headers: { "X-Robots-Tag": "noindex" } },
});
