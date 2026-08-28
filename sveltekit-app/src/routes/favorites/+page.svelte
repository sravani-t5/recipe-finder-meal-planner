<script>
  import { goto } from '$app/navigation';
  import { favorites } from '$lib/stores/favorites.js';
</script>

<svelte:head><title>Favorites · Recipe Planner</title></svelte:head>

<h1>My Favorites</h1>

{#if $favorites.length === 0}
  <p class="empty">You haven't favorited any recipes yet. Go <a href="/">discover some</a>!</p>
{:else}
  <div class="grid">
    {#each $favorites as recipe (recipe.id)}
      <recipe-card
        recipeId={recipe.id}
        recipeTitle={recipe.title}
        image={recipe.image}
        favorite={true}
        onviewRecipe={(e) => goto(`/recipe/${e.detail}`)}
        ontoggleFavorite={() => favorites.remove(recipe.id)}
      ></recipe-card>
    {/each}
  </div>
{/if}

<style>
  h1 { margin-bottom: 18px; }
  .empty { color: #888; }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 18px;
  }
</style>