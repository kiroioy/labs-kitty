// рисует одну карточку в каталоге из переданных данных
export class ProductCardComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return `
            <div class="col-12 col-sm-6 col-lg-4 col-xxl-3 mb-4">
                <div class="card card-sanrio h-100 text-center">
                    <div class="card-img-wrapper">
                        <img class="img-fluid" style="max-height: 140px; object-fit: contain;" alt="">
                    </div>

                    <div class="card-body d-flex flex-column p-3">
                        <span class="fw-bold small d-block mb-1 sanrio-category" data-field="category"></span>
                        <h5 class="card-title fw-bold mb-2" data-field="name"></h5>
                        <p class="card-text text-muted small mb-3" data-field="shortDesc"></p>

                        <div class="sanrio-actions mt-auto">
                            <button type="button" class="btn sanrio-action" data-action="details">
                                Подробнее
                            </button>
                            <button type="button" class="btn sanrio-action sanrio-action-edit" data-action="edit">
                                Редактировать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    render(data, onDetails, onEdit) {
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());
        const card = this.parent.lastElementChild;

        // ключ data-field подсказывает, какой текст из карточки вставить в элемент
        for (const field of card.querySelectorAll("[data-field]")) {
            field.textContent = data[field.dataset.field] ?? "";
        }

        // скрываем изображение, если путь отсутствует или файл не загрузился
        const image = card.querySelector("img");
        image.alt = data.name ?? "";
        if (data.src) {
            image.addEventListener("error", () => { image.hidden = true; }, { once: true });
            image.src = data.src;
        } else {
            image.hidden = true;
        }

        // передаём id выбранного персонажа обработчику страницы
        card.querySelector('[data-action="details"]').addEventListener("click", () => onDetails(data.id));
        card.querySelector('[data-action="edit"]').addEventListener("click", () => onEdit(data.id));
    }
}
