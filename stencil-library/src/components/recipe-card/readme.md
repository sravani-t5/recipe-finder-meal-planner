# recipe-card



<!-- Auto Generated Below -->


## Overview

Displays a single recipe summary (image, title, category/area, favorite toggle).
Emits `viewRecipe` and `toggleFavorite` custom events that the host app
(SvelteKit) listens to in order to navigate or update state.

## Properties

| Property      | Attribute      | Description                                                          | Type      | Default     |
| ------------- | -------------- | -------------------------------------------------------------------- | --------- | ----------- |
| `area`        | `area`         | Area / cuisine, e.g. "Italian"                                       | `string`  | `''`        |
| `category`    | `category`     | Category, e.g. "Dessert"                                             | `string`  | `''`        |
| `favorite`    | `favorite`     | Whether the recipe is currently in the user's favorites              | `boolean` | `false`     |
| `image`       | `image`        | Thumbnail image URL                                                  | `string`  | `undefined` |
| `recipeId`    | `recipe-id`    | Unique id of the recipe (from the public API or user-created recipe) | `string`  | `undefined` |
| `recipeTitle` | `recipe-title` | Recipe title                                                         | `string`  | `undefined` |


## Events

| Event            | Description                                                                | Type                  |
| ---------------- | -------------------------------------------------------------------------- | --------------------- |
| `toggleFavorite` | Emitted when the favorite (heart) icon is clicked                          | `CustomEvent<string>` |
| `viewRecipe`     | Emitted when the card body (image/title) is clicked -> navigate to details | `CustomEvent<string>` |


## Slots

| Slot       | Description |
| ---------- | ----------- |
| `"footer"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
