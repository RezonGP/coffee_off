import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Plugin Tailwind v4 — không cần file config riêng
  ],
  resolve: {
    alias: {
      // "@" trỏ đến thư mục src/
      // Thay vì import "../../components/Button", viết "@/components/Button"
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
