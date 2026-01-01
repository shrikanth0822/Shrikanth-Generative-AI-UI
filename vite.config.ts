import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "deploy", // your requested output folder
  },
  server: {
    open: true,
    host: true,
    port: 3001, // for npm start
  },
});

