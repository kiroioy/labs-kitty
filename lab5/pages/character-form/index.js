import { getJSON } from "../../modules/ajax.js";
import { getCharacterUrl } from "../../modules/charactersUrls.js";

// имена полей совпадают с ключами в json, который возвращает api
const fields = [
    { name: "name", label: "Имя персонажа" },
    { name: "category", label: "Категория" },
    { name: "src", label: "Путь к изображению" },
    { name: "shortDesc", label: "Краткое описание", multiline: true },
    { name: "birthday", label: "День рождения" },
    { name: "hobby", label: "Увлечения", multiline: true },
    { name: "quote", label: "Послание", multiline: true }
];

export class CharacterFormPage {
    constructor(parent, onBack, id = null) {
        this.parent = parent;
        this.onBack = onBack;
        this.id = id;
    }

    getHTML(isEditing) {
        return `
            <main class="container py-4">
                <div class="card card-sanrio mx-auto p-4" style="max-width: 650px;">
                    <h1 class="h4 mb-4">
                        ${isEditing ? "Редактировать персонажа" : "Добавить персонажа"}
                    </h1>
                    <form id="character-form">
                        <p id="character-form-status" role="status" hidden></p>
                        <fieldset ${isEditing ? "disabled" : ""}>
                            ${fields.map(({ name, label, multiline }) => `
                                <div class="mb-3">
                                    <label for="field-${name}" class="form-label">${label}</label>
                                    ${multiline
                                        ? `<textarea id="field-${name}" name="${name}" class="form-control" rows="2"></textarea>`
                                        : `<input id="field-${name}" name="${name}" class="form-control" type="text">`}
                                </div>
                            `).join("")}
                        </fieldset>
                        <button id="character-form-back" type="button" class="btn btn-outline-sanrio">
                            Назад к списку
                        </button>
                    </form>
                </div>
            </main>
        `;
    }

    async render() {
        const isEditing = this.id !== null;
        this.parent.innerHTML = this.getHTML(isEditing);

        const form = this.parent.querySelector("#character-form");
        // в лр5 форма служит для просмотра и ввода, отправка полей появится в лр6
        form.addEventListener("submit", (event) => event.preventDefault());
        form.querySelector("#character-form-back").addEventListener("click", this.onBack);

        // для добавления достаточно пустой формы, редактирование требует загрузки карточки
        if (!isEditing) return;

        const fieldset = form.querySelector("fieldset");
        const status = form.querySelector("#character-form-status");
        status.textContent = "Загрузка персонажа…";
        status.hidden = false;

        try {
            const character = await getJSON(getCharacterUrl(this.id));
            if (!form.isConnected) return;

            // подставляем ответ сервера в поля, отсутствующие значения оставляем пустыми
            for (const { name } of fields) {
                form.elements.namedItem(name).value = character[name] ?? "";
            }

            fieldset.disabled = false;
            status.hidden = true;
        } catch (error) {
            if (form.isConnected) status.textContent = error.message;
        }
    }
}
