import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "build",
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        app: "./js/main.jsx",
        styles: "./styles/main.scss",
      },
    },
  },
});
