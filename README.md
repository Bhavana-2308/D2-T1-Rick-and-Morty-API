
# Multiverse — Character Archive

A premium, responsive Rick and Morty character explorer built using HTML5, CSS3 and Vanilla JavaScript.

The application consumes the Rick and Morty REST API and dynamically renders character information through asynchronous Fetch operations.

## Features

- Real-time data retrieval from an external public API.
- Asynchronous JavaScript using async/await.
- Dynamic character card rendering.
- Character name search.
- Alive, Dead and Unknown status filtering.
- API-driven pagination.
- Input validation with clear error messages.
- Loading skeleton interface.
- Network and HTTP error handling.
- Empty-result handling and retry option.
- Responsive desktop, tablet and mobile layout.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- JavaScript ES Modules
- Fetch API
- REST API

## API Documentation

API: https://rickandmortyapi.com/api/character

Documentation: https://rickandmortyapi.com/documentation

## Project Structure

```text
day-2-multiverse-explorer/
├── index.html
├── assets/
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── config.js
│   ├── api.js
│   ├── validation.js
│   ├── ui.js
│   └── script.js
├── README.md
└── .gitignore
```

## Run Locally

### Using VS Code Live Server

1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click index.html.
4. Select Open with Live Server.

### Using Python

Run the following command inside the project directory:

```bash
python -m http.server 5500
```

Open http://localhost:5500 in your browser.

## Learning Outcomes

This project demonstrates:

- Working with external REST APIs.
- Asynchronous JavaScript.
- Fetch requests and JSON processing.
- Input validation.
- DOM manipulation.
- Event handling.
- API error handling.
- Responsive web design.

## Internship Challenge

Day 02 — Asynchronous Fetch Operations

Level 2

Implementation: Vanilla JavaScript
