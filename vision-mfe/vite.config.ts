import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import federation from "@originjs/vite-plugin-federation"

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "vision",
      filename: "remoteEntry.js",

      exposes: {
        "./App": "./src/App"
      },

      shared: ["react", "react-dom"]
    })
  ],

  server: {
    port: 3001
  }
})