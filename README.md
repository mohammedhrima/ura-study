<p align="center">
  <img src="https://raw.githubusercontent.com/uranest/core/main/assets/logo.png" width="110" alt="Ura">
</p>

<h1 align="center">Study</h1>

<p align="center">
  A local ChatGPT-style assistant.<br>
  UraJS on the page, Ura on the server, `@/ai` over llama.cpp and Ollama.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ura-0.0.1-2F74E8" alt="ura 0.0.1">
  <img src="https://img.shields.io/badge/frontend-UraJS-555" alt="UraJS">
  <img src="https://img.shields.io/badge/llm-llama.cpp-555" alt="llama.cpp">
  <img src="https://img.shields.io/badge/math-BLAS-555" alt="BLAS">
  <img src="https://img.shields.io/badge/db-MongoDB-555" alt="MongoDB">
</p>

```
  frontend/   UraJS pages, layout
     │  HTTP
     ▼
  backend/    settings, modules, native brain
     │
     ▼
  database/   schema, MongoDB collections
```

## Run

From this folder:

```
make test
make run
```

`make run` serves `http://127.0.0.1:8090`.

The first `make` builds llama.cpp if needed, starts MongoDB on `127.0.0.1:27017`, and loads `models/model.gguf`.

## Pages

| Path | Role |
|---|---|
| `/` | sign in or create an account |
| `/chat` | conversations with the local model |
| `/docs` | API routes with input and output |

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port, MongoDB name, model path |
| `backend/modules/` | auth, chats, courses, decks, cards, sources, topics, stats, brain, health |
| `backend/native/` | llama.cpp + BLAS, libmongoc C ABI |
| `backend/shared/` | request body, static UI |
| `database/` | users, sessions, chats, messages, courses, decks, cards, sources, topics |
| `frontend/src/` | UraJS pages and layout |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, run, reset |

## Stack

- [Ura](https://github.com/uranest/ura)
- [UraJS](https://github.com/uranest/ura-js)
- llama.cpp
- BLAS
- MongoDB C driver (`libmongoc`)
- [uranest/ai](https://github.com/uranest/ai)
- [uranest/http](https://github.com/uranest/http)
- [uranest/json](https://github.com/uranest/json)
- [uranest.github.io/website](https://uranest.github.io/website)
- [github.com/uranest](https://github.com/uranest)
