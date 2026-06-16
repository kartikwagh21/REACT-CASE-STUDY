import { defineConfig, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

const transformJsxInJs = () => ({
  name: "transform-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    // Target only .js files in the src directory (exclude node_modules)
    if (id.includes("node_modules") || !id.endsWith(".js")) {
      return null;
    }
    return await transformWithEsbuild(code, id, {
      loader: "jsx",
      jsx: "automatic",
    });
  },
});

export default defineConfig({
  plugins: [react(), transformJsxInJs()],
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
