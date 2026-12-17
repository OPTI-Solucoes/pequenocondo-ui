import fs from "node:fs"
import path from "node:path"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import dts from "vite-plugin-dts"
import pkg from "./package.json" with { type: "json" }

const externalDeps = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
]

// The library build inlines every asset it processes. Fonts and logos must stay
// real files in the package, so they live in public/ and this plugin ships them
// as dist-lib/fonts/* and dist-lib/logos/*, and makes the published CSS point at
// ./fonts/* (relative to styles.css).
function brandAssets(): Plugin {
  const folders = [
    { name: "fonts", from: "public/fonts" },
    { name: "logos", from: "src/assets/logos" },
  ]
  return {
    name: "pequenocondo-brand-assets",
    writeBundle(options) {
      const css = path.resolve(options.dir ?? "dist-lib", "styles.css")
      fs.writeFileSync(
        css,
        fs
          .readFileSync(css, "utf8")
          .replace(/url\((["']?)\/fonts\//g, "url($1./fonts/")
      )
    },
    generateBundle() {
      for (const folder of folders) {
        const dir = path.resolve(import.meta.dirname, folder.from)
        if (!fs.existsSync(dir)) continue
        for (const name of fs.readdirSync(dir)) {
          this.emitFile({
            type: "asset",
            fileName: `${folder.name}/${name}`,
            source: fs.readFileSync(path.join(dir, name)),
          })
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    brandAssets(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ["src/**/*"],
      exclude: ["src/App.tsx", "src/main.tsx", "src/showcase/**/*"],
      outDir: "dist-lib",
      insertTypesEntry: true,
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  publicDir: false,
  build: {
    outDir: "dist-lib",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format === "es" ? "mjs" : "cjs"}`,
    },
    rollupOptions: {
      external: (id) =>
        externalDeps.some((dep) => id === dep || id.startsWith(`${dep}/`)),
      output: {
        assetFileNames: "styles.css",
      },
    },
  },
})
