import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serve em chelzzzs.github.io/services/
  base: "/services/",
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  build: {
    // Uma página HTML por idioma, para a pré-visualização do link (og:*) sair no idioma certo.
    rollupOptions: {
      input: {
        "pt-BR": "index.html",
        "pt-PT": "pt-pt/index.html",
        en: "en/index.html",
      },
    },
  },
});
