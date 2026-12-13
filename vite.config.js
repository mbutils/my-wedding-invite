import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  base: '/',
  build: {
    assetsInlineLimit: 0,

    // rollupOptions: {
    //   output: {
    //     manualChunks(id) {
    //       if (id.includes("node_modules")) {
    //         if (id.includes("gsap")) return "gsap";
    //         if (id.includes("antd")) return "antd";
    //         if (id.includes("react")) return "react";
    //       }
    //     },
    //   },
    // },
  },
})
