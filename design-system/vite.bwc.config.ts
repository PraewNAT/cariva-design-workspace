import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
const ds = import.meta.dirname;
const root = path.resolve(ds, `../products/bwc/prototypes/${process.env.BWC_APP ?? "physician"}`);
export default defineConfig({
  root,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(ds, "src"),
      "react": path.resolve(ds, "node_modules/react"),
      "react-dom": path.resolve(ds, "node_modules/react-dom"),
      "lucide-react": path.resolve(ds, "node_modules/lucide-react"),
      "@fontsource": path.resolve(ds, "node_modules/@fontsource"),
      "@material-symbols": path.resolve(ds, "node_modules/@material-symbols"),
    },
    dedupe: ["react", "react-dom"],
  },
  // Pre-bundle Base UI with the single React copy so newly used controls (e.g. Tabs) do not load a second React.
  optimizeDeps: { include: ["react", "react-dom", "react-dom/client", "@base-ui/react/tabs", "@base-ui/react/button", "@base-ui/react/input", "@base-ui/react/merge-props", "@base-ui/react/use-render", "@base-ui/react/avatar", "@base-ui/react/tooltip", "@base-ui/react/separator", "@base-ui/react/dialog"] },
  server: { fs: { allow: [path.resolve(ds, "..")] } },
  build: { outDir: path.resolve(root, "dist"), emptyOutDir: true },
});
