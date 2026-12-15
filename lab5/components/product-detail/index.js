// показывает полное описание персонажа и кнопки действий
export class ProductDetailComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML() {
        return `
            <div class="card card-sanrio mx-auto my-3 p-4" style="max-width: 650px;">
                <div class="row align-items-center g-3">
                    <div class="col-12 col-sm-5 text-center">
                        <img class="img-fluid" style="max-height: 200px; object-fit: contain;" alt="">
                    </div>

                    <div class="col-12 col-sm-7">
                        <span class="small fw-bold d-block mb-1 sanrio-category" data-field="category"></span>
                        <h3 class="fw-bold mb-2" data-field="name"></h3>
                        <p class="text-muted small mb-3" data-field="shortDesc"></p>

                        <p class="mb-1 small"><strong>День рождения:</strong> <span data-field="birthday"></span></p>
                        <p class="mb-3 small"><strong>Увлечения:</strong> <span data-field="hobby"></span></p>

                        <div class="alert alert-sanrio small p-2 mb-3" role="alert">
                            <strong>Послание:</strong> <span data-field="quote"></span>
                        </div>

                        <div class="sanrio-actions">
                            <button id="back-btn" type="button" class="btn sanrio-action sanrio-action-back">Назад к списку</button>
                            <button id="delete-btn" type="button" class="btn sanrio-action">Удалить</button>
                        </div>
                        <p id="delete-status" class="small mt-2 mb-0" role="status" hidden></p>
                    </div>
                </div>
            </div>
        `;
    }

    render(data, onBack) {
        this.parent.insertAdjacentHTML("beforeend", this.getHTML());

        const card = this.parent.lastElementChild;
        // выводим значения как текст и ставим прочерк для отсутствующих полей
        for (const field of card.querySelectorAll("[data-field]")) {
            field.textContent = data[field.dataset.field] ?? "—";
        }

        const image = card.querySelector("img");
        image.alt = data.name ?? "";
        if (data.src) {
            image.addEventListener("error", () => { image.hidden = true; }, { once: true });
            image.src = data.src;
        } else {
            image.hidden = true;
        }

        card.querySelector("#back-btn").addEventListener("click", onBack);
    }
}
