// fetch возвращает промис, одна функция проверяет ответы для всех методов
async function request(url, options) {
    let response;
    try {
        response = await fetch(url, options);
    } catch {
        throw new Error("Браузер не смог получить ответ от API.");
    }

    // при статусе 4xx или 5xx fetch возвращает ответ, поэтому ошибку выбрасываем сами
    if (!response.ok) {
        const details = await response.json().catch(() => null);
        const message = details?.error ?? "Сервер отклонил запрос";
        throw new Error(`${message} (HTTP ${response.status})`);
    }

    // статус 204 означает пустое тело, остальные успешные ответы читаем как json
    return response.status === 204 ? null : response.json();
}

export function getJSON(url) {
    return request(url);
}

// для post и patch преобразуем объект в json и указываем тип тела запроса
export function sendJSON(method, url, data) {
    return request(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}

export function deleteRequest(url) {
    return request(url, { method: "DELETE" });
}
