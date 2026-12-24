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
  <img src="https://img.shields.io/badge/db-MongoDB-555" alt="MongoDB">
</p>

![Study home page](assets/home.jpg)

```
  frontend/   UraJS pages, layout
     │  HTTP
     ▼
  backend/    settings, modules, shared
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
| `/` | home, with the model's status |
| `/login` | sign in |
| `/signup` | create an account |
| `/chat` | conversations with the local model |
| `/shelf` | saved chats |
| `/account` | your account and stats |
| `/about` | how the brain, the account and the stored chats fit together |
| `/docs` | API routes with input and output |

![A signed-in chat answered by the local model](assets/chat.jpg)

## Layout

| Path | Role |
|---|---|
| `backend/app.ura` | boot + listen |
| `backend/settings/` | port, MongoDB name, model path |
| `backend/modules/` | auth, brain, card, chats, course, deck, health, source, stats, topic |
| `backend/shared/` | request body, static UI |
| `native/` | `abi.c`, a small C shim over llama.cpp; `make` copies the native libraries here |
| `database/` | users, sessions, chats, messages, courses, decks, cards, sources, topics |
| `frontend/src/` | UraJS pages and layout |
| `tests/` | page and API checks |
| `Makefile` | frontend, backend, run, reset |

## Built with

| Tool | Used for |
|---|---|
| [Ura](https://github.com/uranest/ura) | the compiler |
| [cstd](https://github.com/uranest/cstd) | C standard library bindings |
| [core](https://github.com/uranest/core) | Ura standard library: Array, String, io, Map, Set, Pool |
| [http](https://github.com/uranest/http) | HTTP/1.1 server with Express-style routing |
| [sqlite](https://github.com/uranest/sqlite) | SQLite bindings |
| [db](https://github.com/uranest/db) | database facade over SQLite |
| [json](https://github.com/uranest/json) | JSON parse, build and encode |
| [orm](https://github.com/uranest/orm) | table models: schema, migrations and rows |
| [test](https://github.com/uranest/test) | checks for the test suite |
| [mongo](https://github.com/uranest/mongo) | MongoDB bindings over libmongoc |
| [llama](https://github.com/uranest/llama) | llama.cpp bindings |
| [ai](https://github.com/uranest/ai) | chat interface over Ollama and llama.cpp |
| [UraJS](https://github.com/uranest/ura-js) | the frontend framework, written in TypeScript |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | runs the model inside the backend |
| [Ollama](https://github.com/ollama/ollama) | the fallback when llama.cpp cannot load the model |
| [MongoDB](https://github.com/mongodb/mongo) | stores users, chats and study material |
| [MongoDB C driver](https://github.com/mongodb/mongo-c-driver) | libmongoc, the client under mongo |

More about Ura: [uranest.github.io/website](https://uranest.github.io/website)
