
import { API_CONFIG } from "./config.js";

const elements = {
    grid: document.getElementById("characterGrid"),
    feedback: document.getElementById("feedback"),
    resultCount: document.getElementById("resultCount"),
    pagination: document.getElementById("pagination"),
    previousButton: document.getElementById("previousButton"),
    nextButton: document.getElementById("nextButton"),
    pageInfo: document.getElementById("pageInfo")
};

function createElement(tag, className, text = "") {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

export function showLoading() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < API_CONFIG.SKELETON_COUNT; i++) {
        const card = createElement("div", "skeleton-card");
        const image = createElement("div", "skeleton-image");
        const content = createElement("div", "skeleton-content");

        content.append(
            createElement("div", "skeleton-line"),
            createElement("div", "skeleton-line short")
        );

        card.append(image, content);
        fragment.append(card);
    }

    elements.grid.replaceChildren(fragment);
    elements.grid.setAttribute("aria-busy", "true");

    hideMessage();
}

export function hideLoading() {
    elements.grid.setAttribute("aria-busy", "false");
}

export function showMessage(title, message, type = "info", retryCallback = null) {
    const heading = createElement("h3", "feedback-title", title);
    const description = createElement("p", "feedback-description", message);

    elements.feedback.replaceChildren(heading, description);
    elements.feedback.className = `feedback ${type}`;
    elements.feedback.hidden = false;

    if (retryCallback) {
        const retry = createElement("button", "retry-button", "Try again");

        retry.type = "button";
        retry.addEventListener("click", retryCallback);

        elements.feedback.append(retry);
    }
}

export function hideMessage() {
    elements.feedback.hidden = true;
    elements.feedback.replaceChildren();
    elements.feedback.className = "feedback";
}

function createDetail(label, value) {
    const wrapper = createElement("div", "character-detail");

    wrapper.append(
        createElement("span", "detail-label", label),
        createElement("p", "detail-value", value || "Unknown")
    );

    return wrapper;
}

function createCharacterCard(character) {
    const card = createElement("article", "character-card");

    const imageWrapper = createElement("div", "card-image");
    const image = document.createElement("img");

    image.src = character.image;
    image.alt = `Portrait of ${character.name}`;
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
        image.remove();
        imageWrapper.append(
            createElement("div", "image-fallback", "Image unavailable")
        );
    }, { once: true });

    imageWrapper.append(image);

    const info = createElement("div", "character-info");
    const name = createElement("h3", "character-name", character.name);

    const status = String(character.status || "unknown").toLowerCase();
    const validStatuses = ["alive", "dead", "unknown"];
    const safeStatus = validStatuses.includes(status) ? status : "unknown";

    const meta = createElement("div", "character-meta");
    const dot = createElement("span", `status-dot status-${safeStatus}`);

    const statusText = createElement(
        "span",
        "status-text",
        `${character.status || "Unknown"} · ${character.species || "Unknown"}`
    );

    meta.append(dot, statusText);

    info.append(
        name,
        meta,
        createDetail("GENDER", character.gender),
        createDetail("ORIGIN", character.origin?.name)
    );

    card.append(imageWrapper, info);

    return card;
}

export function renderCharacters(characters) {
    const fragment = document.createDocumentFragment();

    characters.forEach(character => {
        fragment.append(createCharacterCard(character));
    });

    elements.grid.replaceChildren(fragment);

    hideMessage();
    hideLoading();
}

export function updateResultCount(displayed, total) {
    elements.resultCount.textContent =
        `${displayed} displayed · ${total} characters found`;
}

export function updatePagination(currentPage, totalPages) {
    const showPagination = totalPages > 1;

    elements.pagination.hidden = !showPagination;

    elements.previousButton.disabled = currentPage <= 1;
    elements.nextButton.disabled = currentPage >= totalPages;

    elements.pageInfo.textContent =
        `Page ${currentPage} of ${totalPages}`;
}

export function showEmptyResults(message) {
    elements.grid.replaceChildren();
    elements.pagination.hidden = true;

    hideLoading();

    showMessage(
        "No characters found",
        message,
        "info"
    );
}
