# notes-app-back-end

A small Hapi-based REST API for creating, reading, updating, and deleting notes.

[Repository](https://github.com/MirzaAlbab/notes-app-back-end)

## Features

- Note handlers and routes in src/
- Generated note identifiers with nanoid
- Development and production start scripts
- ESLint configuration

## Technology

`@hapi/hapi` ^21.3.1

## Getting started

Install a Node.js version compatible with Hapi 21.

```bash
git clone https://github.com/MirzaAlbab/notes-app-back-end.git
cd notes-app-back-end
```

```bash
npm install
npm run start-dev
```

The development API listens on `http://localhost:5000`. Use `npm run start-prod` for the production-mode start script in a compatible shell; the server then binds to `0.0.0.0`.

## Development and checks

```bash
npm run lint
```

The `npm test` script is a placeholder. Review `src/routes.js` for the available note endpoints.

## Project structure

- `src/` — Application source

## Project notes

Notes are stored in the in-memory array in src/notes.js and are lost when the process restarts. The configured npm test command is a placeholder.

## License

Original project code is available under the [MIT License](LICENSE). Third-party libraries, templates, datasets, and assets retain their own terms and attribution.

## API access control

Set `API_TOKEN` to a strong, private random value in the server environment. All API routes (including reads) require `Authorization: Bearer <token>`; missing configuration denies every request. Do not place this token in public browser code: use a trusted same-origin backend/proxy to attach it. Rotate any previously exposed token.

Set `CORS_ORIGIN` to the exact trusted frontend origin (for example `https://app.example.com`); comma-separated origins are supported. When unset, cross-origin browser access is disabled. Same-origin clients do not require CORS. CORS is not an authentication mechanism.

Run `npm test` to check access-control regressions. Dependency lockfile was updated within existing semver ranges; `npm audit --omit=dev` reports zero production advisories at update time.
