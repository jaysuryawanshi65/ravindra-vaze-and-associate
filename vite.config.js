import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("framer-motion")) {
              return "animation";
            }

            if (id.includes("@supabase")) {
              return "supabase";
            }

            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("scheduler")
            ) {
              return "react-vendor";
            }

            if (id.includes("lucide-react")) {
              return "icons";
            }

            if (id.includes("i18next")) {
              return "i18n";
            }
          }
        },
      },
    },
  },
});
