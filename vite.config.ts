import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serve em chelzzzs.github.io/services/
  base: "/services/",
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
});
