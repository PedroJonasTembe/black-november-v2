import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";

export default defineConfig({
  plugins: [
    react(),
    // Optimiza as fotos das galerias no build: redimensiona e converte para WebP.
    // Pode colocar fotos grandes (ex.: JPG da câmara) em src/assets/portfolio/ sem se preocupar com o peso.
    imagetools(),
  ],
  build: {
    target: "es2019",
    cssCodeSplit: false,
  },
});
