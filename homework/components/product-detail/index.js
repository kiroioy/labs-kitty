import { countCharacterAliasPrefixes } from "../../modules/characterAliases.js";
import { isEqualObj } from "../../modules/isEqualObj.js";

function getCharacterDetails({ id, name, ...details }) {
    return details;
}

export class ProductDetailComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data, canCompare = false) {
        const characterName = data.name.toLowerCase().replace(/[^a-z]/g, "");
        const characterAliases = data.aliases;
        const matchingAliasCount = countCharacterAliasPrefixes(
            characterAliases,
            characterName
        );
        return `
            <div class="card card-sanrio mx-auto my-3 p-4" style="max-width: 960px;">
                <div class="row g-3 align-items-center">
                    <div class="col-12 col-md-3 text-center">
                        <img src="${data.src}" class="img-fluid" style="max-height: 200px; object-fit: contain;" alt="${data.name}">
                    </div>

                    <figure class="col-12 col-md-4 mb-0 text-center">
                        <div id="character-model" class="character-model" data-model-src="./models/hello-kitty-and-friends.glb">
                            <p class="small mb-0 px-2" role="status">Загружаем 3D-модель…</p>
                        </div>
                        <figcaption id="character-model-caption" class="small mt-2">Hello Kitty &amp; Friends</figcaption>
                    </figure>

                    <!-- колонка с описанием -->
                    <div class="col-12 col-md-5">
                        <span class="small fw-bold d-block mb-1" style="color: #2098d1;">${data.category}</span>
                        <h3 class="fw-bold mb-2" style="color: #2d2a26;">${data.name}</h3>
                        <p class="text-muted small mb-3">${data.shortDesc}</p>

                        <p class="mb-1 small"><strong>День рождения:</strong> ${data.birthday}</p>
                        <p class="mb-3 small"><strong>Увлечения:</strong> ${data.hobby}</p>

                        <!-- Bootstrap Alert -->
                        <div class="alert alert-sanrio small p-2 mb-3" role="alert">
                            <strong>Послание:</strong> ${data.quote}
                        </div>

                        <p class="mb-1 small">
                            <strong>Короткие имена:</strong> ${characterAliases.join(", ") || "нет"}
                        </p>
                        <p class="mb-3 small">
                            <strong>Совпадают с началом имени:</strong> ${matchingAliasCount}
                        </p>

                        <div class="mb-3" ${canCompare ? "" : "hidden"}>
                            <label for="character-to-compare" class="form-label small fw-bold mb-1">
                                Сравнить сведения с другой карточкой
                            </label>
                            <select id="character-to-compare" class="form-select form-select-sm">
                                <option value="">Выберите карточку</option>
                            </select>
                            <p id="character-comparison-result" class="small mt-1 mb-0" role="status"></p>
                        </div>

                        <button id="back-btn" class="btn btn-sanrio btn-sm w-100">Назад к списку</button>
                    </div>
                </div>
            </div>
        `;
    }

    addListeners(data, onBack, otherCharacters) {
        this.parent.querySelector("#back-btn").addEventListener("click", onBack);

        if (otherCharacters.length === 0) {
            return;
        }

        const select = this.parent.querySelector("#character-to-compare");
        const result = this.parent.querySelector("#character-comparison-result");
        const currentDetails = getCharacterDetails(data);

        for (const character of otherCharacters) {
            select.add(new Option(character.name, String(character.id)));
        }

        select.addEventListener("change", () => {
            const selectedCharacter = otherCharacters.find((character) => String(character.id) === select.value);
            if (!selectedCharacter) {
                result.textContent = "";
                return;
            }

            result.textContent = isEqualObj(currentDetails, getCharacterDetails(selectedCharacter))
                ? "Сведения совпадают"
                : "Сведения различаются";
        });
    }

    render(data, onBack, otherCharacters = []) {
        const html = this.getHTML(data, otherCharacters.length > 0);
        this.parent.insertAdjacentHTML("beforeend", html);
        this.addListeners(data, onBack, otherCharacters);
    }
}
