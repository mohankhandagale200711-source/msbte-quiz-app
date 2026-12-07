import { defineConfig } from "vite"; import react from "@vitejs/plugin-react"; import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
  server: { proxy: { "/api": "http://localhost:5000" } },
  plugins: [react(), VitePWA({ registerType: "autoUpdate", manifest: {
    name: "Syllabus Quiz", short_name: "Quiz", display: "standalone", theme_color: "#2f5d50", background_color: "#f6f5f1",
    icons: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }, { src: "icon-512.png", sizes: "512x512", type: "image/png" }] } })] });
