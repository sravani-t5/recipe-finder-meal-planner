<script>
  import { goto } from '$app/navigation';
  import { userRecipes } from '$lib/stores/userRecipes.js';
  import { validateRecipe, parseIngredientsText } from '$lib/utils/validate.js';

  let title = $state('');
  let category = $state('');
  let area = $state('');
  let image = $state('');
  let ingredientsText = $state('');
  let instructions = $state('');
  let errors = $state({});

  function submit(e) {
    e.preventDefault();
    const draft = { title, category, area, image, ingredientsText, instructions };
    const { valid, errors: errs } = validateRecipe(draft);
    errors = errs;
    if (!valid) return;

    const created = userRecipes.add({
      title: title.trim(),
      category: category.trim(),
      area: area.trim(),
      image: image.trim(),
      instructions: instructions.trim(),
      ingredients: parseIngredientsText(ingredientsText),
    });
    goto(`/recipe/${created.id}`);
  }
</script>

<svelte:head><title>New Recipe · Recipe Planner</title></svelte:head>

<h1>Create a Recipe</h1>

<form onsubmit={submit} class="recipe-form">
  <label>
    Title
    <input bind:value={title} placeholder="e.g. Grandma's Lasagna" />
    {#if errors.title}<span class="err">{errors.title}</span>{/if}
  </label>

  <label>
    Category
    <input bind:value={category} placeholder="e.g. Dinner, Dessert" />
    {#if errors.category}<span class="err">{errors.category}</span>{/if}
  </label>

  <label>
    Cuisine / Area (optional)
    <input bind:value={area} placeholder="e.g. Italian" />
  </label>

  <label>
    Image URL (optional)
    <input bind:value={image} placeholder="https://…" />
    {#if errors.image}<span class="err">{errors.image}</span>{/if}
  </label>

  <label>
    Ingredients (one per line)
    <textarea bind:value={ingredientsText} rows="6" placeholder={"200g flour\n2 eggs\n1 tsp salt"}></textarea>
    {#if errors.ingredientsText}<span class="err">{errors.ingredientsText}</span>{/if}
  </label>

  <label>
    Instructions
    <textarea bind:value={instructions} rows="8" placeholder="Step-by-step instructions…"></textarea>
    {#if errors.instructions}<span class="err">{errors.instructions}</span>{/if}
  </label>

  <div class="form-actions">
    <app-button type="submit" variant="primary">Save recipe</app-button>
    <a href="/my-recipes"><app-button variant="ghost" type="button">Cancel</app-button></a>
  </div>
</form>

<style>
  h1 { margin-bottom: 18px; }
  .recipe-form { display: flex; flex-direction: column; gap: 16px; max-width: 560px; }
  label { display: flex; flex-direction: column; gap: 6px; font-size: 0.88rem; color: #444; }
  input, textarea {
    padding: 9px 10px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.92rem;
  }
  .err { color: #c0392b; font-size: 0.78rem; }
  .form-actions { display: flex; gap: 10px; margin-top: 6px; }
  .form-actions a { text-decoration: none; }
</style>
