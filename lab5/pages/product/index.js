import { ProductDetailComponent } from "../../components/product-detail/index.js";
import { deleteRequest, getJSON } from "../../modules/ajax.js";
import { getCharacterUrl } from "../../modules/charactersUrls.js";

// загружает подробности одной карточки и управляет её удалением
export class ProductPage {
    constructor(parent, id, onBack) {
        this.parent = parent;
        this.id = id;
        this.onBack = onBack;
    }

    getHTML() {
        return `
            <header class="d-flex justify-content-between align-items-center py-3 px-4 mb-4">
                <span class="fs-5 fw-bold sanrio-title">Sanrio Characters</span>
                <button id="product-home-btn" type="button" class="btn btn-sm btn-outline-sanrio">Домой</button>
            </header>
            <div class="container pb-5">
                <div id="detail-container"></div>
            </div>
        `;
    }

    addDeleteListener(container, homeButton, character) {
        const deleteButton = container.querySelector("#delete-btn");
        const backButton = container.querySelector("#back-btn");
        const status = container.querySelector("#delete-status");
        const buttons = [deleteButton, backButton, homeButton];

        deleteButton.addEventListener("click", async () => {
            if (!window.confirm(`Удалить карточку «${character.name}»?`)) return;

            // блокируем кнопки до ответа сервера, чтобы запрос не отправился повторно
            buttons.forEach((button) => { button.disabled = true; });
            status.textContent = "Удаление персонажа…";
            status.hidden = false;

            try {
                // после удаления возвращаемся в каталог, который заново запросит список
                await deleteRequest(getCharacterUrl(this.id));
                if (container.isConnected) this.onBack();
            } catch (error) {
                if (container.isConnected) status.textContent = error.message;
            } finally {
                buttons.forEach((button) => { button.disabled = false; });
            }
        });
    }

    async render() {
        this.parent.innerHTML = this.getHTML();
        const homeButton = this.parent.querySelector("#product-home-btn");
        homeButton.addEventListener("click", this.onBack);

        const container = this.parent.querySelector("#detail-container");
        container.textContent = "Загрузка персонажа…";

        try {
            // запрашиваем одну запись по id и передаём её компоненту подробностей
            const character = await getJSON(getCharacterUrl(this.id));
            if (!container.isConnected) return;

            container.replaceChildren();
            const detail = new ProductDetailComponent(container);
            detail.render(character, this.onBack);
            this.addDeleteListener(container, homeButton, character);
        } catch (error) {
            if (container.isConnected) container.textContent = error.message;
        }
    }
}
