# React + TypeScript + Vite

## Getting started

Requires Node.js `>=22.18`: the [Onyx](../gems/onyx/README.md) demo's build runs TypeScript directly, which needs Node's built-in type stripping. (Vite alone would accept `^20.19.0 || >=22.12.0`.)

Run it locally with one command:

```sh
./run.sh
```

This installs dependencies (only if `node_modules` isn't already there) and starts the dev server. It'll print a local URL (typically `http://localhost:5173`) — open that in your browser.

The same server also serves the Onyx demo at `/onyx.html` (add `?theme=dark-dimmed&onyx=off` to pick a starting view). `npm run dev` and `npm run build` first rebuild Onyx (`npm run onyx:prepare`, about 3 s), installing its dependencies the first time; restart the dev server to pick up token edits.

Equivalent manual steps, if you'd rather run them yourself:

```sh
npm install
npm run dev
```

---

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
