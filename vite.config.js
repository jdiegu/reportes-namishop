import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: parseInt(process.env.VITE_DEV_PORT || "5175"),
    allowedHosts: ["namishop-reportes.jdiegu.online"],
    proxy: {
      "/api": {
        target: "https://namishop-api.jdiegu.online",
        changeOrigin: true,
      },
      "/uploads": {
        target: "https://namishop-api.jdiegu.online",
        changeOrigin: true,
      },
    },
  },
});
