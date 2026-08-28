<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { searchRecipes, getCategories, filterByCategory, getRandomRecipes } from '$lib/api/mealdb.js';
  import { favorites } from '$lib/stores/favorites.js';

  let recipes = $state([]);
  let categories = $state([]);
  let query = $state('');
  let selectedCategory = $state('');
  let loading = $state(true);
  let errorMsg = $state('');

  async function loadInitial() {
    loading = true;
    try {
      categories = await getCategories();
      recipes = await getRandomRecipes(8);
    } catch (e) {
      errorMsg = 'Could not load recipes right now. Please try again.';
    } finally {
      loading = false;
    }
  }

  async function runSearch(term) {
    loading = true;
    errorMsg = '';
    try {
      recipes = term ? await searchRecipes(term) : await getRandomRecipes(8);
      if (!recipes.length) errorMsg = `No recipes found for "${term}".`;
    } catch (e) {
      errorMsg = 'Search failed. Please try again.';
    } finally {
      loading = false;
    }
  }

  async function applyCategory(cat) {
    selectedCategory = cat;
    loading = true;
    try {
      recipes = cat ? await filterByCategory(cat) : await getRandomRecipes(8);
    } finally {
      loading = false;
    }
  }

  function handleView(e) {
    goto(`/recipe/${e.detail}`);
  }

  function handleToggleFavorite(e, recipe) {
    favorites.toggle(recipe);
  }

  onMount(loadInitial);
</script>

<svelte:head><title>Discover Recipes · Recipe Planner</title></svelte:head>

<section class="search-section">
  <search-bar
    value={query}
    placeholder="Search by recipe name…"
    onsearchChange={(e) => (query = e.detail)}
    onsearchSubmit={(e) => runSearch(e.detail)}
  >
    <select slot="filters" onchange={(e) => applyCategory(e.target.value)}>
      <option value="">All categories</option>
      {#each categories as c}
        <option value={c.strCategory}>{c.strCategory}</option>
      {/each}
    </select>
  </search-bar>
</section>

{#if loading}
  <p class="status">Loading recipes…</p>
{:else if errorMsg}
  <p class="status error">{errorMsg}</p>
{:else}
  <div class="grid">
    {#each recipes as recipe (recipe.id)}
      <recipe-card
        recipeId={recipe.id}
        recipeTitle={recipe.title}
        image={recipe.image}
        category={recipe.category ?? ''}
        area={recipe.area ?? ''}
        favorite={$favorites.some(f => f.id === recipe.id)}
        onviewRecipe={handleView}
        ontoggleFavorite={() => handleToggleFavorite(null, recipe)}
      ></recipe-card>
    {/each}
  </div>
{/if}

<style>
  .search-section {
    margin-bottom: 24px;
  }

  select {
    padding: 7px 10px;
    border-radius: 8px;
    border: 1px solid #ddd;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 18px;
  }

  .status {
    text-align: center;
    color: #888;
    padding: 40px 0;
  }

  .status.error {
    color: #c0392b;
  }
</style>