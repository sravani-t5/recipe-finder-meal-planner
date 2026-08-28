<script>
  import { goto } from '$app/navigation';
  import { userRecipes } from '$lib/stores/userRecipes.js';
</script>

<svelte:head><title>My Recipes · Recipe Planner</title></svelte:head>

<div class="header-row">
  <h1>My Recipes</h1>
  <a href="/my-recipes/new"><app-button variant="primary">+ New recipe</app-button></a>
</div>

{#if $userRecipes.length === 0}
  <p class="empty">You haven't created any recipes yet.</p>
{:else}
  <div class="grid">
    {#each $userRecipes as recipe (recipe.id)}
      <recipe-card
        recipeId={recipe.id}
        recipeTitle={recipe.title}
        image={recipe.image}
        category={recipe.category ?? ''}
        onviewRecipe={(e) => goto(`/recipe/${e.detail}`)}
        ontoggleFavorite={() => {}}
      >
        <div slot="footer" class="row-actions">
          <a href={`/my-recipes/${recipe.id}/edit`}>Edit</a>
          <button onclick={() => userRecipes.remove(recipe.id)}>Delete</button>
        </div>
      </recipe-card>
    {/each}
  </div>
{/if}

<style>
  .header-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .header-row a { text-decoration: none; }
  .empty { color: #888; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; }
  .row-actions { display: flex; gap: 10px; margin-top: 8px; }
  .row-actions button { border: none; background: none; color: #c0392b; cursor: pointer; padding: 0; font-size: 0.82rem; }
  .row-actions a { font-size: 0.82rem; }
</style>