
import { API_CONFIG } from "./config.js";

export async function getCharacters(
    { name = "", status = "", page = API_CONFIG.DEFAULT_PAGE } = {},
    signal
) {
    const url = new URL(API_CONFIG.BASE_URL);

    if (name) url.searchParams.set("name", name);
    if (status) url.searchParams.set("status", status);

    url.searchParams.set("page", String(page));

    let response;

    try {
        response = await fetch(url, {
            method: "GET",
            headers: { Accept: "application/json" },
            signal
        });
    } catch (error) {
        if (error.name === "AbortError") throw error;

        throw new Error(
            "Connection failed. Please check your internet and try again."
        );
    }

    if (response.status === 404) {
        return {
            info: { count: 0, pages: 0, next: null, prev: null },
            results: []
        };
    }

    if (!response.ok) {
        throw new Error(
            `Request failed (${response.status}). Please try again.`
        );
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("The API returned an invalid response.");
    }

    if (!data?.info || !Array.isArray(data.results)) {
        throw new Error("Unexpected data received from the API.");
    }

    return data;
}
