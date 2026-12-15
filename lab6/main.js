// vite собирает локальный шрифт, bootstrap и стили приложения вместе с модулями
import "@fontsource-variable/comfortaa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import { MainPage } from "./pages/main/index.js";

// берём контейнер из index.html и запускаем каталог с первым запросом к api
const root = document.getElementById("root");
new MainPage(root).render();
