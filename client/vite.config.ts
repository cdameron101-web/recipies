import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { readFileSync, copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    {
      name: "service-worker",
      configureServer(server) {
        server.middlewares.use("/sw.js", (_req, res) => {
          const sw = readFileSync(path.resolve(__dirname, "src/sw.js"));
          res.setHeader("Content-Type", "application/javascript");
          res.end(sw);
        });
      },
      closeBundle() {
        copyFileSync(
          path.resolve(__dirname, "src/sw.js"),
          path.resolve(__dirname, "dist/sw.js")
        );
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5174",
        changeOrigin: true,
      },
    },
  },
});
