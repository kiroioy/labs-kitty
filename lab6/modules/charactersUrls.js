// относительный адрес отправляет запрос к тому же источнику, что отдал страницу
const baseUrl = "/characters";

export function getCharactersUrl({ name = "", category = "all" } = {}) {
    // собираем параметры активных фильтров и кодируем их для url
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (category !== "all") params.set("category", category);

    const query = params.toString();
    return query ? `${baseUrl}?${query}` : baseUrl;
}

// адрес одной записи используется для get, patch и delete
export function getCharacterUrl(id) {
    return `${baseUrl}/${id}`;
}
