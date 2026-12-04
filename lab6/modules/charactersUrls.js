const baseUrl = "/characters";

export function getCharactersUrl({ name = "", category = "all" } = {}) {
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (category !== "all") params.set("category", category);

    const query = params.toString();
    return query ? `${baseUrl}?${query}` : baseUrl;
}

export function getCharacterUrl(id) {
    return `${baseUrl}/${id}`;
}
