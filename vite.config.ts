import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  base: "/",                // ★ 必须是根路径，不能是 /recipe/
  plugins: [react(), tsconfigPaths()],
});
