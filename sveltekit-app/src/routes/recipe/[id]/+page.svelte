<script>
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { getRecipeById } from '$lib/api/mealdb.js';
  import { favorites } from '$lib/stores/favorites.js';
  import { userRecipes } from '$lib/stores/userRecipes.js';
  import { mealPlan, DAYS, MEAL_TYPES } from '$lib/stores/mealPlan.js';

  let recipe = $state(null);
  let loading = $state(true);
  let notFound = $state(false);
  let showPlanPicker = $state(false);
  let rating = $state(0);

  async function load() {
    loading = true;
    notFound = false;
    const id = $page.params.id;

    // A user-created recipe id looks like "u_..."; check local store first.
    if (id.startsWith('u_')) {
      const local = userRecipes.getById($userRecipes, id);
      recipe = local ?? null;
      notFound = !local;
      loading = false;
      return;
    }

    try {
      recipe = await getRecipeById(id);
      notFound = !recipe;
    } catch {
      notFound = true;
    } finally {
      loading = false;
    }
  }

  function assignToPlan(day, mealType) {
    mealPlan.assign(day, mealType, { id: recipe.id, title: recipe.title, image: recipe.image });
    showPlanPicker = false;
  }

  $effect(() => {
    $page.params.id; // re-run when id changes
    load();
  });
</script>

<svelte:head><title>{recipe ? recipe.title : 'Recipe'} · Recipe Planner</title></svelte:head>

{#if loading}
  <p class="status">Loading recipe…</p>
{:else if notFound}
  <p class="status error">Recipe not found.</p>
{:else}
  <article class="recipe-detail">
    <div class="hero">
      {#if recipe.image}<img src={recipe.image} alt={recipe.title} />{/if}
      <div class="hero-info">
        <h1>{recipe.title}</h1>
        <div class="badges">
          {#if recipe.category}<recipe-badge label={recipe.category} variant="primary"></recipe-badge>{/if}
          {#if recipe.area}<recipe-badge label={recipe.area} variant="secondary"></recipe-badge>{/if}
          {#if !recipe.isExternal}<recipe-badge label="My recipe" variant="success"></recipe-badge>{/if}
        </div>

       
        <star-rating rating={rating} onratingChange={(e) => (rating = e.detail)}></star-rating>

        <div class="actions">
          <app-button
            variant={$favorites.some(f => f.id === recipe.id) ? 'danger' : 'primary'}
            onclick={() => favorites.toggle({ id: recipe.id, title: recipe.title, image: recipe.image })}
          >
            {$favorites.some(f => f.id === recipe.id) ? '♥ Remove favorite' : '♡ Add to favorites'}
          </app-button>

          <app-button variant="secondary" onclick={() => (showPlanPicker = !showPlanPicker)}>
            📅 Add to meal plan
          </app-button>

          {#if !recipe.isExternal}
            <a href={`/my-recipes/${recipe.id}/edit`}><app-button variant="ghost">✎ Edit</app-button></a>
            <app-button variant="danger" onclick={() => { userRecipes.remove(recipe.id); history.back(); }}>
              🗑 Delete
            </app-button>
          {/if}
        </div>

        {#if showPlanPicker}
          <div class="plan-picker">
            {#each DAYS as day}
              <div class="day-col">
                <strong>{day}</strong>
                {#each MEAL_TYPES as type}
                  <button onclick={() => assignToPlan(day, type)}>{type}</button>
                {/each}
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </div>

    <div class="content">
      <section>
        <h2>Ingredients</h2>
        <ul>
          {#each recipe.ingredients as ing}
            <li>{ing.measure ? `${ing.measure} — ` : ''}{ing.name}</li>
          {/each}
        </ul>
      </section>

      <section>
        <h2>Instructions</h2>
        <p class="instructions">{recipe.instructions}</p>
      </section>
    </div>
  </article>
{/if}

<style>
  .status { text-align: center; color: #888; padding: 40px 0; }
  .status.error { color: #c0392b; }

  .hero {
    display: flex;
    gap: 26px;
    flex-wrap: wrap;
    margin-bottom: 30px;
  }

  .hero img {
    width: 320px;
    max-width: 100%;
    border-radius: 14px;
    object-fit: cover;
  }

  .hero-info { flex: 1; min-width: 260px; }
  .badges { display: flex; gap: 8px; margin: 10px 0; flex-wrap: wrap; }

  .actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; }
  .actions a { text-decoration: none; }

  .plan-picker {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    margin-top: 16px;
    padding: 12px;
    background: #fff;
    border-radius: 10px;
    border: 1px solid #eee;
  }

  .day-col { display: flex; flex-direction: column; gap: 4px; min-width: 100px; }
  .day-col button {
    border: 1px solid #eee;
    background: #fafafa;
    border-radius: 6px;
    padding: 4px 6px;
    cursor: pointer;
    font-size: 0.78rem;
  }

  .content { display: grid; grid-template-columns: 1fr 2fr; gap: 30px; }
  @media (max-width: 640px) { .content { grid-template-columns: 1fr; } }

  ul { padding-left: 18px; line-height: 1.9; }
  .instructions { line-height: 1.7; white-space: pre-line; }
</style>