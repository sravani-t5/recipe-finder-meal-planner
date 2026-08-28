# reciplan-ui

A small Stencil-based Web Component library used by the Recipe Finder & Meal
Planner SvelteKit app.

## Components

| Tag              | Purpose                                             | Key events                          |
|------------------|------------------------------------------------------|--------------------------------------|
| `<recipe-card>`  | Recipe summary card (image, title, tags, favorite)  | `viewRecipe`, `toggleFavorite`       |
| `<star-rating>`  | 1–5 star rating input/display                        | `ratingChange`                       |
| `<recipe-badge>` | Small colored label (category, difficulty, etc.)     | –                                     |
| `<app-button>`   | Themed button with slot content                      | native `click`                       |
| `<meal-slot>`    | A day/meal cell in the weekly planner grid            | `assignMeal`, `removeMeal`           |
| `<search-bar>`   | Search input with a `filters` slot                    | `searchChange`, `searchSubmit`       |

## Local development

```bash
npm install
npm start        # stencil dev server with live reload at localhost:3333
npm run build     # production build -> dist/, loader/
```

## Publishing to npm

```bash
npm login
npm version patch   # or minor / major – follow semver
npm run build
npm publish --access public
```

See the root README of the project for the full step-by-step publishing
walkthrough and the published package link.
