import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// Only import in dev
let devPlugins = [];
if (process.env.NODE_ENV === "development") {
  try {
    const { componentTagger } = require("lovable-tagger");
    devPlugins.push(componentTagger());
  } catch (e) {
    console.warn("lovable-tagger not available in production");
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), ...devPlugins],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
