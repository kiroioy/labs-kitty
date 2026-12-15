// оборачиваем события xhr в промис, чтобы страницы могли использовать await
function request(method, url, responseType, failureMessage) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);
        xhr.responseType = responseType;

        // событие загрузки приходит и при ошибке http, поэтому проверяем статус
        xhr.onload = () => {
            const succeeded = xhr.status >= 200 && xhr.status < 300;
            const missingJSON = responseType === "json" && xhr.response === null;

            if (succeeded && !missingJSON) {
                resolve(xhr.response);
            } else {
                reject(new Error(`${failureMessage}. HTTP ${xhr.status}`));
            }
        };

        // при сетевой ошибке или блокировке cors отклоняем промис
        xhr.onerror = () => {
            reject(new Error("Браузер не смог получить ответ от API"));
        };

        xhr.send();
    });
}

export function getJSON(url) {
    return request("GET", url, "json", "Не удалось загрузить данные");
}

// успешный delete возвращает 204 с пустым телом, чтение json здесь не нужно
export function deleteRequest(url) {
    return request("DELETE", url, "", "Не удалось удалить персонажа");
}
