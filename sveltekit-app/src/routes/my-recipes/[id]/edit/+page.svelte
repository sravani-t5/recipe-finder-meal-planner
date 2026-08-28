<script>
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { userRecipes } from '$lib/stores/userRecipes.js';
  import { validateRecipe, parseIngredientsText } from '$lib/utils/validate.js';

  let original = $derived(userRecipes.getById($userRecipes, $page.params.id));

  let title = $state('');
  let category = $state('');
  let area = $state('');
  let image = $state('');
  let ingredientsText = $state('');
  let instructions = $state('');
  let errors = $state({});
  let hydrated = $state(false);

  $effect(() => {
    if (original && !hydrated) {
      title = original.title ?? '';
      category = original.category ?? '';
      area = original.area ?? '';
      image = original.image ?? '';
      ingredientsText = (original.ingredients ?? []).map(i => [i.measure, i.name].filter(Boolean).join(' ')).join('\n');
      instructions = original.instructions ?? '';
      hydrated = true;
    }
  });

  function submit(e) {
    e.preventDefault();
    const draft = { title, category, area, image, ingredientsText, instructions };
    const { valid, errors: errs } = validateRecipe(draft);
    errors = errs;
    if (!valid || !original) return;

    userRecipes.update(original.id, {
      title: title.trim(),
      category: category.trim(),
      area: area.trim(),
      image: image.trim(),
      instructions: instructions.trim(),
      ingredients: parseIngredientsText(ingredientsText),
    });
    goto(`/recipe/${original.id}`);
  }
</script>

<svelte:head><title>Edit Recipe · Recipe Planner</title></svelte:head>

{#if !original}
  <p class="status error">Recipe not found (or it isn't one of your own recipes).</p>
{:else}
  <h1>Edit Recipe</h1>

  <form onsubmit={submit} class="recipe-form">
    <label>
      Title
      <input bind:value={title} />
      {#if errors.title}<span class="err">{errors.title}</span>{/if}
    </label>

    <label>
      Category
      <input bind:value={category} />
      {#if errors.category}<span class="err">{errors.category}</span>{/if}
    </label>

    <label>
      Cuisine / Area (optional)
      <input bind:value={area} />
    </label>

    <label>
      Image URL (optional)
      <input bind:value={image} />
      {#if errors.image}<span class="err">{errors.image}</span>{/if}
    </label>

    <label>
      Ingredients (one per line)
      <textarea bind:value={ingredientsText} rows="6"></textarea>
      {#if errors.ingredientsText}<span class="err">{errors.ingredientsText}</span>{/if}
    </label>

    <label>
      Instructions
      <textarea bind:value={instructions} rows="8"></textarea>
      {#if errors.instructions}<span class="err">{errors.instructions}</span>{/if}
    </label>

    <div class="form-actions">
      <app-button type="submit" variant="primary">Save changes</app-button>
      <a href={`/recipe/${original.id}`}><app-button variant="ghost" type="button">Cancel</app-button></a>
    </div>
  </form>
{/if}

<style>
  h1 { margin-bottom: 18px; }
  .status.error { color: #c0392b; }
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
