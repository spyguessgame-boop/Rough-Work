import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel auto-detects Vite: build command `npm run build`, output `dist`.
// `allowedHosts: true` lets the sandbox preview gateway reach the server.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: true
  },
  preview: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: true
  }
});
