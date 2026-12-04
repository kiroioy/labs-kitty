async function request(url, options) {
    let response;
    try {
        response = await fetch(url, options);
    } catch {
        throw new Error("Браузер не смог получить ответ от API.");
    }

    if (!response.ok) {
        const details = await response.json().catch(() => null);
        const message = details?.error ?? "Сервер отклонил запрос";
        throw new Error(`${message} (HTTP ${response.status})`);
    }

    return response.status === 204 ? null : response.json();
}

export function getJSON(url) {
    return request(url);
}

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
