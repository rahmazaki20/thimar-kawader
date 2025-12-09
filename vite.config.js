import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://kawader17.areez.co",
        changeOrigin: true,
        secure: false,
        rewrite:  (path) => path.replace(/^\/api/, '')
      },
      "/web" : {
        target : "https://kawader17.areez.co",
        changeOrigin: true,
        secure : false
      }
    },
  },
});
