<script>
  import { mealPlan, DAYS, MEAL_TYPES } from '$lib/stores/mealPlan.js';
  import { favorites } from '$lib/stores/favorites.js';

  let pickerFor = $state(null); // { day, mealType } | null

  function openPicker(e) {
    pickerFor = e.detail;
  }

  function pickRecipe(recipe) {
    if (!pickerFor) return;
    mealPlan.assign(pickerFor.day, pickerFor.mealType, { id: recipe.id, title: recipe.title, image: recipe.image });
    pickerFor = null;
  }

  function removeMeal(e) {
    mealPlan.remove(e.detail.day, e.detail.mealType);
  }
</script>

<svelte:head><title>Weekly Meal Plan · Recipe Planner</title></svelte:head>

<div class="header-row">
  <h1>Weekly Meal Plan</h1>
  <app-button variant="ghost" onclick={() => mealPlan.clearWeek()}>Clear week</app-button>
</div>

<div class="planner-grid">
  {#each DAYS as day}
    <div class="day-column">
      <h3>{day}</h3>
      {#each MEAL_TYPES as type}
        {@const entry = $mealPlan[`${day}-${type}`]}
        <meal-slot
          day={day}
          mealType={type}
          recipeTitle={entry?.title ?? ''}
          recipeImage={entry?.image ?? ''}
          onassignMeal={openPicker}
          onremoveMeal={removeMeal}
        ></meal-slot>
      {/each}
    </div>
  {/each}
</div>

{#if pickerFor}
  <div class="modal-backdrop" onclick={() => (pickerFor = null)}>
    <div class="modal" onclick={(e) => e.stopPropagation()}>
      <h3>Pick a recipe for {pickerFor.mealType} · {pickerFor.day}</h3>
      {#if $favorites.length === 0}
        <p>No favorites saved yet. <a href="/">Browse recipes</a> and favorite a few first.</p>
      {:else}
        <div class="picker-grid">
          {#each $favorites as recipe (recipe.id)}
            <button class="picker-item" onclick={() => pickRecipe(recipe)}>
              {#if recipe.image}<img src={recipe.image} alt={recipe.title} />{/if}
              <span>{recipe.title}</span>
            </button>
          {/each}
        </div>
      {/if}
      <app-button variant="secondary" onclick={() => (pickerFor = null)}>Close</app-button>
    </div>
  </div>
{/if}

<style>
  .header-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }

  .planner-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(150px, 1fr));
    gap: 12px;
    overflow-x: auto;
  }

  .day-column h3 { font-size: 0.95rem; margin-bottom: 8px; }
  .day-column { display: flex; flex-direction: column; gap: 8px; }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
  }

  .modal {
    background: #fff;
    border-radius: 14px;
    padding: 22px;
    max-width: 560px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
  }

  .picker-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 10px;
    margin: 16px 0;
  }

  .picker-item {
    border: 1px solid #eee;
    background: #fafafa;
    border-radius: 10px;
    padding: 6px;
    cursor: pointer;
    text-align: center;
  }

  .picker-item img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
  .picker-item span { display: block; font-size: 0.78rem; margin-top: 4px; }
</style>