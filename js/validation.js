
import { API_CONFIG } from "./config.js";

export function validateSearch(input) {
    const value = input.trim();

    if (!value) {
        return {
            valid: false,
            value,
            message: "Please enter a character name."
        };
    }

    if (value.length < API_CONFIG.MIN_SEARCH_LENGTH) {
        return {
            valid: false,
            value,
            message: `Enter at least ${API_CONFIG.MIN_SEARCH_LENGTH} characters.`
        };
    }

    if (value.length > API_CONFIG.MAX_SEARCH_LENGTH) {
        return {
            valid: false,
            value,
            message: `Maximum ${API_CONFIG.MAX_SEARCH_LENGTH} characters allowed.`
        };
    }

    if (!/^[\p{L}\p{N}\s.'’-]+$/u.test(value)) {
        return {
            valid: false,
            value,
            message: "Use only letters, numbers, spaces, apostrophes or hyphens."
        };
    }

    return {
        valid: true,
        value,
        message: ""
    };
}
