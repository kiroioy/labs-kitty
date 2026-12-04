import "@fontsource-variable/comfortaa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import { MainPage } from "./pages/main/index.js";

const root = document.getElementById("root");
new MainPage(root).render();
