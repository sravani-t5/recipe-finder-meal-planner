# Recipe Finder & Meal Planner

A recipe discovery + weekly meal-planning app built with **Svelte 5 / SvelteKit**
on the front end and a reusable **StencilJS** web-component library
(`reciplan-ui`) consumed as a published **npm package**.

- 🔗 **GitHub repo:** https://github.com/sravani-t5/recipe-finder-meal-planner
- 📦 **npm package (reciplan-ui):** https://www.npmjs.com/package/reciplan-ui
- 🌐 **Deployed app:** https://recipe-finder-meal-planner-five.vercel.app

---

## 1. Project structures

```
recipe-planner-project/
├── stencil-library/     # StencilJS component library -> published as "reciplan-ui"
│   └── src/components/  # recipe-card, star-rating, recipe-badge, app-button, meal-slot, search-bar
└── sveltekit-app/        # SvelteKit 2 + Svelte 5 application (consumes reciplan-ui from npm)
    └── src/routes/       # /, /recipe/[id], /favorites, /meal-plan, /my-recipes, /my-recipes/new, /my-recipes/[id]/edit
```

The two folders are independent packages/repos-in-one: build and publish the
library first, then the app installs it like any other npm dependency.

---

## 2. Recipe data source

The app uses **[TheMealDB](https://www.themealdb.com/api.php)**, a free public
recipe API (no signup/API key required for the endpoints used here — the
shared test key `1` is used). See `sveltekit-app/src/lib/api/mealdb.js`.

User-created recipes (Add/Edit/Delete) are stored **locally** (see
Assumptions below) and are given ids prefixed `u_` so the app can tell them
apart from API recipes when loading `/recipe/[id]`.

---

## 3. Step-by-step: build & publish the Stencil library

```bash
cd stencil-library
npm install

# develop with live reload at http://localhost:3333
npm start

# production build -> creates dist/, loader/, and updates readme.md's API table
npm run build
```

### Publish to npm

1. Create an npm account if you don't have one: https://www.npmjs.com/signup
2. Decide on a package name. This project ships as **`reciplan-ui`**
   (unscoped). If that name is taken, either pick another unique name or use
   a scope you own, e.g. `@yourusername/reciplan-ui` (scoped packages need
   `publishConfig.access: "public"`, already set in `package.json`).
3. Log in and publish:

   ```bash
   npm login
   npm version 1.0.0        # or: npm version patch / minor / major on later releases
   npm run build
   npm publish --access public
   ```

4. Confirm it published: `https://www.npmjs.com/package/reciplan-ui`

### Versioning convention

Semantic Versioning (`MAJOR.MINOR.PATCH`):
- **PATCH** — bug fixes / style tweaks with no API change (`npm version patch`)
- **MINOR** — new component or new prop/event, backwards compatible (`npm version minor`)
- **MAJOR** — breaking change to an existing component's public API (`npm version major`)

Each `npm version <bump>` command updates `package.json`, creates a git tag,
and you should `git push --follow-tags` so the tag lands on GitHub too.

---

## 4. Step-by-step: run the SvelteKit app

```bash
cd sveltekit-app
npm install
```

The app's `package.json` already lists `"reciplan-ui": "^1.0.0"` as a
dependency, so `npm install` pulls the **published** package from npm — the
app never imports Stencil source files directly.

```bash
npm run dev       # starts the SvelteKit dev server (default http://localhost:5173)
npm run build     # production build
npm run preview   # preview the production build locally
```

Open the printed local URL in your browser.

> If you haven't published the library yet (or want to test locally first),
> run `npm link` inside `stencil-library` after `npm run build`, then
> `npm link reciplan-ui` inside `sveltekit-app` to symlink it instead of
> installing from the registry.

---

## 5. How the SvelteKit app consumes the Stencil package

- **Registration:** `src/lib/register-components.js` dynamically imports
  `reciplan-ui` inside `onMount()` in the root `+layout.svelte`. Because the
  library is built with Stencil's `dist-custom-elements` output target and
  `customElementsExportBehavior: 'auto-define-custom-elements'`, importing
  the package is enough to register every `<recipe-card>`, `<star-rating>`,
  `<recipe-badge>`, `<app-button>`, `<meal-slot>` and `<search-bar>` tag as a
  native custom element. This runs client-side only, since custom elements
  need a real DOM.
- **Props → components:** plain attributes (`recipeTitle`, `image`,
  `category`, `favorite`, `rating`, …) are passed straight onto the custom
  element tags from Svelte markup, e.g.
  `<recipe-card recipeTitle={recipe.title} favorite={isFav}>`.
- **Events → SvelteKit:** Stencil components emit native `CustomEvent`s
  (`viewRecipe`, `toggleFavorite`, `ratingChange`, `assignMeal`,
  `removeMeal`, `searchChange`, `searchSubmit`). Svelte listens with the
  normal `on:eventName={...}` directive, e.g.
  `<recipe-card on:viewRecipe={(e) => goto('/recipe/' + e.detail)}>`.
- **Slots:** `<recipe-card>` exposes a `footer` slot (used on the "My
  Recipes" page for Edit/Delete links), and `<search-bar>` exposes a
  `filters` slot (used on the Discover page for the category `<select>`).

---

## 6. Feature → file map

| Requirement | Where |
|---|---|
| Search / browse / filter recipes | `routes/+page.svelte`, `lib/api/mealdb.js` |
| Recipe details page | `routes/recipe/[id]/+page.svelte` |
| Add / edit / delete user recipes + validation | `routes/my-recipes/**`, `lib/utils/validate.js`, `lib/stores/userRecipes.js` |
| Favorites (add/remove/view) | `lib/stores/favorites.js`, `routes/favorites/+page.svelte` |
| Weekly meal planner | `lib/stores/mealPlan.js`, `routes/meal-plan/+page.svelte`, `<meal-slot>` |
| Stencil library | `stencil-library/src/components/**` |

---

## 7. Assumptions

- No backend/database was required by the brief, so **favorites**, **user
  recipes**, and the **meal plan** are persisted in the browser's
  `localStorage` per device/browser (see `lib/utils/storage.js`). This keeps
  the app fully client-side and easy to deploy as a static/SSR SvelteKit
  site without provisioning a database.
- The public recipe API is **TheMealDB**; any other public recipe API (e.g.
  Spoonacular) could be swapped in by replacing `lib/api/mealdb.js` without
  touching the rest of the app.
- "Recipes created by the user" are distinguished from API recipes by an
  `u_`-prefixed id and an `isExternal: false` flag; only user recipes are
  editable/deletable from the UI.
- Ratings (`<star-rating>`) are session-only (not persisted) since ratings
  weren't part of the required scope — they demonstrate the component but
  can be wired into `userRecipes`/`favorites` storage if needed.
- Single meal per day/meal-type slot (Breakfast/Lunch/Dinner) was chosen for
  the weekly grid rather than an unlimited list, to keep the planner UI
  simple; `mealPlan.js` can be extended to arrays per slot if needed.

---

## 8. Deployment

Any static/Node host that supports SvelteKit works. Example with Vercel:

```bash
cd sveltekit-app
npm i -g vercel
vercel        # follow prompts; the SvelteKit auto adapter detects Vercel
```

Or Netlify: connect the `sveltekit-app` folder as the base directory, build
command `npm run build`, and let `@sveltejs/adapter-auto` pick the Netlify
adapter (install `@sveltejs/adapter-netlify` explicitly if you want to lock
it in).

After deploying, put the live URL at the top of this README.

---

## 9. Scripts summary

| Location | Command | What it does |
|---|---|---|
| `stencil-library` | `npm start` | Dev server w/ live reload |
| `stencil-library` | `npm run build` | Build `dist/`, `loader/`, docs |
| `stencil-library` | `npm publish --access public` | Publish to npm |
| `sveltekit-app` | `npm run dev` | Start SvelteKit dev server |
| `sveltekit-app` | `npm run build` | Production build |
| `sveltekit-app` | `npm run preview` | Preview production build |
