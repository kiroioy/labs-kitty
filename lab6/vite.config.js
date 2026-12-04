import { defineConfig } from "vite";

const proxy = { "/characters": "http://localhost:3000" };

export default defineConfig({
    server: { proxy },
    preview: { proxy },
    build: {
        outDir: "dist",
        sourcemap: false,
        rolldownOptions: {
            output: {
                entryFileNames: "assets/bundle-[hash].js"
            }
        }
    }
});
