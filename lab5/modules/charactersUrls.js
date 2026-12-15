// в лр5 фронтенд запущен отдельно, поэтому указываем полный адрес api
// собирает адрес запроса
const baseUrl = "http://localhost:3000/characters";

export function getCharactersUrl({ name = "", category = "all" } = {}) {
    const url = new URL(baseUrl);

    // добавляем только активные фильтры
    if (name.trim()) url.searchParams.set("name", name.trim());
    if (category !== "all") url.searchParams.set("category", category);

    return url.toString();
}

// общий адрес одной записи для просмотра, редактирования и удаления
export function getCharacterUrl(id) {
    return `${baseUrl}/${id}`;
}