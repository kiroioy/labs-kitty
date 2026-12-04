import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";
import { CharacterFormPage } from "../character-form/index.js";
import { getJSON } from "../../modules/ajax.js";
import { getCharactersUrl } from "../../modules/charactersUrls.js";

// главная страница
export class MainPage {
    constructor(parent) {
        this.parent = parent;
        this.currentCategory = "all";
        this.searchName = "";
    }

    clickCard(id) {
        const productPage = new ProductPage(this.parent, id, () => this.render());
        productPage.render();
    }

    openForm(id = null) {
        const formPage = new CharacterFormPage(this.parent, {
            id,
            onBack: () => this.render(),
            onSaved: () => this.clickHome()
        });
        formPage.render();
    }

    // смена категории фильтра
    onFilter(category) {
        this.currentCategory = category;
        this.render();
    }

    clickHome() {
        this.currentCategory = "all";
        this.searchName = "";
        this.render();
    }

    getHTML() {
        return `
            <header class="d-flex justify-content-between align-items-center py-3 px-4 mb-4">
                <span class="fs-5 fw-bold sanrio-title">Sanrio Characters</span>
                <button id="home-btn" class="btn btn-sm btn-outline-sanrio">Домой</button>
            </header>

            <div class="container pb-5">
                <!-- панель управления: кнопки фильтрации и кнопка добавления -->
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm ${this.currentCategory === 'all' ? 'btn-sanrio' : 'btn-outline-sanrio'} filter-btn" data-category="all">Все</button>
                        <button class="btn btn-sm ${this.currentCategory === 'кошечка' ? 'btn-sanrio' : 'btn-outline-sanrio'} filter-btn" data-category="кошечка">Кошечки</button>
                        <button class="btn btn-sm ${this.currentCategory === 'зайка' ? 'btn-sanrio' : 'btn-outline-sanrio'} filter-btn" data-category="зайка">Зайки</button>
                        <button class="btn btn-sm ${this.currentCategory === 'собачка' ? 'btn-sanrio' : 'btn-outline-sanrio'} filter-btn" data-category="собачка">Собачки</button>
                    </div>

                    <button id="add-btn" type="button" class="btn btn-sm btn-sanrio">Добавить карточку</button>
                </div>

                <form id="search-form" class="d-flex gap-2 mb-4">
                    <label for="search-name" class="visually-hidden">Имя персонажа</label>
                    <input id="search-name" class="form-control" placeholder="Имя персонажа">
                    <button type="submit" class="btn btn-sanrio">Найти</button>
                </form>

                <!-- контейнер для сетки карточек -->
                <div id="cards-container" class="row"></div>
            </div>
        `;
    }

    // навешивание слушателей событий (оживление кнопок)
    addListeners() {
        this.parent.querySelector("#home-btn").addEventListener("click", () => this.clickHome());
        this.parent.querySelector("#add-btn").addEventListener("click", () => this.openForm());

        // на все кнопки фильтра вешаем клик
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                // e.target.dataset.category читает атрибут data-category кнопки
                this.onFilter(e.target.dataset.category);
            });
        });
        const input = this.parent.querySelector("#search-name");
        input.value = this.searchName;

        this.parent.querySelector("#search-form").addEventListener("submit", (event) => {
            event.preventDefault();
            this.searchName = input.value.trim();
            this.render();
        });
    }

    async render() {
        this.parent.innerHTML = this.getHTML();
        this.addListeners();

        const container = this.parent.querySelector("#cards-container");

        try {
            const items = await getJSON(getCharactersUrl({
                name: this.searchName,
                category: this.currentCategory
            }));

            if (!container.isConnected) return;

            if (items.length === 0) {
                container.textContent = "Персонажи не найдены";
                return;
            }

            for (const item of items) {
                const card = new ProductCardComponent(container);
                card.render(item, (id) => this.clickCard(id), (id) => this.openForm(id));
            }
        } catch (error) {
            if (container.isConnected) container.textContent = error.message;
        }
    }
}
