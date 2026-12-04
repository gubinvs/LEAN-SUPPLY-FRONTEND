import ApiUrl from "../js/ApiUrl.js";

/**
 * Централизованный клиент для обращения к REST API сервиса.
 * Все запросы к бэкенду должны проходить через этот модуль —
 * раньше fetch() вызывался напрямую более чем в 20 компонентах.
 */

/** Выполняет запрос и возвращает распарсенный JSON. */
export async function apiRequest(path, options = {}) {
    const response = await fetch(`${ApiUrl}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/** Выполняет POST-запрос с JSON-телом. */
export function apiPost(path, body) {
    return apiRequest(path, {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export default { request: apiRequest, post: apiPost };

