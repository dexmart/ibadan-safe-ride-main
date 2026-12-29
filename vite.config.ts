import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "localhost", // Only this computer can open the test server, not the whole network.
    port: 8080,
  },
  plugins: [react()],
  ssr: {
    // CommonJS-only packages are bundled into the prerender build so Node can load them.
    noExternal: ["react-helmet-async"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
