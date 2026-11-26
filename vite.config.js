import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Ruta base para GitHub Pages: https://luisbusta7.github.io/ejercicios-react-1/
  base: "/ejercicios-react-1/",
  plugins: [react()],
});
