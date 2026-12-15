import { defineConfig } from "vite";

// в режиме разработки vite переадресует запросы api в лр4
const proxy = { "/characters": "http://localhost:3000" };

export default defineConfig({
    // исходные картинки копируются отсюда в готовую сборку
    publicDir: "static",
    server: { proxy },
    preview: { proxy },
    // готовая сборка сохраняется в public, затем её копируют в public сервера лр4
    build: {
        outDir: "public",
        // выключаем карты исходников, чтобы в devtools был виден собранный модуль
        sourcemap: false,
        rolldownOptions: {
            output: {
                entryFileNames: "assets/bundle-[hash].js"
            }
        }
    }
});
