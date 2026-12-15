import { getJSON, sendJSON } from "../../modules/ajax.js";
import { getCharacterUrl, getCharactersUrl } from "../../modules/charactersUrls.js";

// список ключей api, подписей и правил ввода переиспользуем при отрисовке и сохранении
const fields = [
    { name: "name", label: "Имя персонажа", required: true },
    { name: "category", label: "Категория", required: true },
    { name: "src", label: "Путь к изображению" },
    { name: "shortDesc", label: "Краткое описание", multiline: true, required: true },
    { name: "birthday", label: "День рождения" },
    { name: "hobby", label: "Увлечения", multiline: true },
    { name: "quote", label: "Послание", multiline: true }
];

export class CharacterFormPage {
    constructor(parent, { id = null, onBack, onSaved }) {
        this.parent = parent;
        this.id = id;
        this.onBack = onBack;
        this.onSaved = onSaved;
        this.character = null;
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
                            ${fields.map(({ name, label, multiline, required }) => {
                                const attributes = `id="field-${name}" name="${name}" class="form-control"${required ? " required" : ""}`;

                                return `
                                    <div class="mb-3">
                                        <label for="field-${name}" class="form-label">${label}</label>
                                        ${multiline
                                            ? `<textarea ${attributes} rows="2"></textarea>`
                                            : `<input ${attributes} type="text">`}
                                    </div>
                                `;
                            }).join("")}
                        </fieldset>
                        <div class="sanrio-actions">
                            <button id="character-form-back" type="button" class="btn sanrio-action">
                                Назад к списку
                            </button>
                            <button id="character-form-save" type="submit"
                                    class="btn sanrio-action sanrio-action-edit" ${isEditing ? "disabled" : ""}>
                                Сохранить
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        `;
    }

    // собираем тело запроса, при редактировании берём только изменённые поля
    getValues(form, isEditing) {
        const data = {};
        for (const { name, label, required } of fields) {
            const value = form.elements.namedItem(name).value.trim();

            if (required && !value) {
                throw new Error(`Заполни поле «${label}».`);
            }
            if (isEditing && value === (this.character[name] ?? "").trim()) continue;
            if (isEditing && !value) {
                throw new Error(`Поле «${label}» нельзя оставить пустым.`);
            }
            if (value) data[name] = value;
        }
        return data;
    }

    async render() {
        const isEditing = this.id !== null;
        this.parent.innerHTML = this.getHTML(isEditing);

        const form = this.parent.querySelector("#character-form");
        const fieldset = form.querySelector("fieldset");
        const status = form.querySelector("#character-form-status");
        const backButton = form.querySelector("#character-form-back");
        const saveButton = form.querySelector("#character-form-save");
        backButton.addEventListener("click", this.onBack);

        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (saveButton.disabled) return;

            status.hidden = false;
            status.classList.remove("text-danger");
            try {
                const data = this.getValues(form, isEditing);
                if (Object.keys(data).length === 0) {
                    status.textContent = "Изменений нет.";
                    return;
                }

                // блокируем форму на время запроса, чтобы исключить повторное сохранение
                fieldset.disabled = backButton.disabled = saveButton.disabled = true;
                status.textContent = "Сохранение персонажа…";
                // patch обновляет существующую запись, post создаёт новую
                if (isEditing) {
                    await sendJSON("PATCH", getCharacterUrl(this.id), data);
                } else {
                    await sendJSON("POST", getCharactersUrl(), data);
                }

                if (form.isConnected) this.onSaved();
            } catch (error) {
                if (form.isConnected) {
                    status.textContent = error.message;
                    status.classList.add("text-danger");
                }
            } finally {
                fieldset.disabled = backButton.disabled = saveButton.disabled = false;
            }
        });

        if (!isEditing) return;

        status.textContent = "Загрузка персонажа…";
        status.hidden = false;
        try {
            const character = await getJSON(getCharacterUrl(this.id));
            if (!form.isConnected) return;

            // сохраняем исходные значения для сравнения и заполняем поля формы
            this.character = character;
            for (const { name } of fields) {
                form.elements.namedItem(name).value = character[name] ?? "";
            }
            fieldset.disabled = saveButton.disabled = false;
            status.hidden = true;
        } catch (error) {
            if (form.isConnected) {
                status.textContent = error.message;
                status.classList.add("text-danger");
            }
        }
    }
}
