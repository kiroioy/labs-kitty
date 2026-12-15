import { ProductDetailComponent } from "../../components/product-detail/index.js";
import { MainPage } from "../main/index.js";

// страница подробностей персонажа
export class ProductPage {
    constructor(parent, id, currentData) {
        this.parent = parent;
        this.id = id;             // id выбранного персонажа
        this.data = currentData;  // Сохраняем актуальный массив карточек
        this.disposeCharacterModel = null;
    }

    // возврат в каталог
    clickBack() {
        this.disposeCharacterModel?.();
        this.disposeCharacterModel = null;
        const mainPage = new MainPage(this.parent, this.data);
        mainPage.render();
    }

    async loadCharacterModel(container) {
        const status = container.querySelector('[role="status"]');
        try {
            const { showCharacterModel } = await import("../../modules/characterModel.js?v=2");
            if (container.isConnected) {
                this.disposeCharacterModel = await showCharacterModel(container);
            }
        } catch (error) {
            console.error("Ошибка загрузки 3D-модели", error);
            if (container.isConnected) {
                status.textContent = "Не удалось загрузить 3D-модель";
                container.replaceChildren(status);
            }
        }
    }

    getHTML() {
        return `
            <header class="d-flex justify-content-between align-items-center py-3 px-4 mb-4">
                <span class="fs-5 fw-bold" style="color: #ff3366; letter-spacing: 0.5px;">Sanrio Characters</span>
                <button id="product-home-btn" class="btn btn-sm btn-outline-sanrio">Домой</button>
            </header>
            <div class="container pb-5">
                <div id="detail-container"></div>
            </div>
        `;
    }

    addListeners() {
        // клик на кнопку Домой возвращает в каталог
        document.getElementById("product-home-btn").addEventListener("click", () => this.clickBack());
    }

    render() {
        this.parent.innerHTML = this.getHTML();
        this.addListeners();

        // находим нужного персонажа в массиве по id
        const character = this.data.find(item => item.id === this.id);
        const container = document.getElementById("detail-container");

        // отрисовка компонент ProductDetailComponent
        const detail = new ProductDetailComponent(container);
        const otherCharacters = this.data.filter(item => item.id !== this.id);
        detail.render(character, () => this.clickBack(), otherCharacters);

        this.loadCharacterModel(container.querySelector("#character-model"));
    }
}
