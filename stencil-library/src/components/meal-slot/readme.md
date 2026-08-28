# meal-slot



<!-- Auto Generated Below -->


## Overview

A single day/meal-slot cell used in the Weekly Meal Planner grid.
Shows the assigned recipe (if any) and lets the user assign/remove one.

## Properties

| Property      | Attribute      | Description                                                     | Type     | Default     |
| ------------- | -------------- | --------------------------------------------------------------- | -------- | ----------- |
| `day`         | `day`          |                                                                 | `string` | `undefined` |
| `mealType`    | `meal-type`    | Optional meal type label, e.g. "Breakfast" / "Lunch" / "Dinner" | `string` | `''`        |
| `recipeImage` | `recipe-image` |                                                                 | `string` | `''`        |
| `recipeTitle` | `recipe-title` |                                                                 | `string` | `''`        |


## Events

| Event        | Description                                                          | Type                                              |
| ------------ | -------------------------------------------------------------------- | ------------------------------------------------- |
| `assignMeal` | Emitted when the empty slot is clicked -> host opens a recipe picker | `CustomEvent<{ day: string; mealType: string; }>` |
| `removeMeal` | Emitted when the remove (x) button on a filled slot is clicked       | `CustomEvent<{ day: string; mealType: string; }>` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
