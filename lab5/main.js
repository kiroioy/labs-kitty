// точка входа: загружаем главную страницу каталога
import {MainPage} from "./pages/main/index.js";

// находим контейнер из index.html, в который вставляются все экраны
const root = document.getElementById("root");

// передаем контейнер странице, чтобы она могла отрисовать каталог
const mainPage = new MainPage(root);

// отображаем каталог и запускаем первый запрос к api
mainPage.render();
