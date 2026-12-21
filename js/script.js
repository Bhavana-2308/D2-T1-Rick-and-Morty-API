
import { API_CONFIG } from "./config.js";
import { getCharacters } from "./api.js";
import { validateSearch } from "./validation.js";

import {
    showLoading,
    hideLoading,
    showMessage,
    hideMessage,
    renderCharacters,
    updateResultCount,
    updatePagination,
    showEmptyResults
} from "./ui.js";

const elements = {
    form: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    statusFilter: document.getElementById("statusFilter"),
    searchButton: document.getElementById("searchButton"),
    clearButton: document.getElementById("clearButton"),
    inputMessage: document.getElementById("inputMessage"),
    previousButton: document.getElementById("previousButton"),
    nextButton: document.getElementById("nextButton")
};

const state = {
    name: "",
    status: "",
    page: API_CONFIG.DEFAULT_PAGE,
    totalPages: 1,
    controller: null,
    requestId: 0,
    isLoading: false
};

function showInputError(message) {
    elements.inputMessage.textContent = message;
    elements.searchInput.setAttribute("aria-invalid", "true");
}

function clearInputError() {
    elements.inputMessage.textContent = "";
    elements.searchInput.removeAttribute("aria-invalid");
}

function setLoading(isLoading) {
    state.isLoading = isLoading;

    elements.searchButton.disabled = isLoading;
    elements.searchInput.disabled = isLoading;
    elements.statusFilter.disabled = isLoading;

    elements.searchButton.textContent = isLoading
        ? "Loading..."
        : "Search ↗";
}

async function loadCharacters() {
    state.controller?.abort();

    const controller = new AbortController();
    const requestId = ++state.requestId;

    state.controller = controller;

    setLoading(true);
    showLoading();

    try {
        const data = await getCharacters(
            {
                name: state.name,
                status: state.status,
                page: state.page
            },
            controller.signal
        );

        if (requestId !== state.requestId) return;

        state.totalPages = data.info.pages || 0;

        if (data.results.length === 0) {
            updateResultCount(0, 0);

            showEmptyResults(
                "No matching characters were found. Try a different name or status."
            );

            return;
        }

        renderCharacters(data.results);

        updateResultCount(data.results.length, data.info.count);

        updatePagination(state.page, state.totalPages);

    } catch (error) {
        if (error.name === "AbortError") return;
        if (requestId !== state.requestId) return;

        hideLoading();

        showMessage(
            "Unable to load the collection",
            error.message,
            "error",
            loadCharacters
        );

    } finally {
        if (requestId === state.requestId) {
            setLoading(false);
            state.controller = null;
        }
    }
}

/* Search */

elements.form.addEventListener("submit", async event => {
    event.preventDefault();

    const validation = validateSearch(elements.searchInput.value);

    if (!validation.valid) {
        showInputError(validation.message);
        elements.searchInput.focus();
        return;
    }

    clearInputError();

    state.name = validation.value;
    state.status = elements.statusFilter.value;
    state.page = API_CONFIG.DEFAULT_PAGE;

    await loadCharacters();
});

/* Status filter */

elements.statusFilter.addEventListener("change", async () => {
    const input = elements.searchInput.value.trim();

    if (input) {
        const validation = validateSearch(input);

        if (!validation.valid) {
            showInputError(validation.message);
            elements.searchInput.focus();
            return;
        }

        state.name = validation.value;
    } else {
        state.name = "";
    }

    clearInputError();

    state.status = elements.statusFilter.value;
    state.page = API_CONFIG.DEFAULT_PAGE;

    await loadCharacters();
});

/* Reset */

elements.clearButton.addEventListener("click", async () => {
    state.name = "";
    state.status = "";
    state.page = API_CONFIG.DEFAULT_PAGE;

    elements.searchInput.value = "";
    elements.statusFilter.value = "";

    clearInputError();
    hideMessage();

    await loadCharacters();
});

/* Pagination */

elements.previousButton.addEventListener("click", async () => {
    if (state.isLoading || state.page <= 1) return;

    state.page--;
    await loadCharacters();
});

elements.nextButton.addEventListener("click", async () => {
    if (state.isLoading || state.page >= state.totalPages) return;

    state.page++;
    await loadCharacters();
});

/* Input feedback */

elements.searchInput.addEventListener("input", () => {
    if (elements.searchInput.value.trim()) {
        clearInputError();
    }
});

elements.searchInput.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        elements.searchInput.value = "";
        clearInputError();
    }
});

/* Initial collection */

loadCharacters();
