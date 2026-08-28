<script>
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { registerReciplanUI } from '$lib/register-components.js';

  let ready = $state(false);

  onMount(async () => {
    await registerReciplanUI();
    ready = true;
  });

  const links = [
    { href: '/', label: 'Discover' },
    { href: '/favorites', label: 'Favorites' },
    { href: '/meal-plan', label: 'Meal Plan' },
    { href: '/my-recipes', label: 'My Recipes' },
  ];
</script>

<div class="app-shell">
  <header>
    <a class="brand" href="/">🍲 Recipe Planner</a>
    <nav>
      {#each links as link}
        <a href={link.href} class:active={$page.url.pathname === link.href}>{link.label}</a>
      {/each}
    </nav>
  </header>

  <main>
    {#if ready}
      <slot />
    {:else}
      <p class="loading">Loading UI components…</p>
    {/if}
  </main>

  <footer>
    Built with SvelteKit + Stencil (reciplan-ui) · Data from TheMealDB
  </footer>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: system-ui, sans-serif;
    background: #fafafa;
    color: #1a1a1a;
  }

  .app-shell {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 28px;
    background: #fff;
    border-bottom: 1px solid #eee;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .brand {
    font-weight: 700;
    font-size: 1.1rem;
    text-decoration: none;
    color: #ff6b35;
  }

  nav {
    display: flex;
    gap: 18px;
  }

  nav a {
    text-decoration: none;
    color: #555;
    font-size: 0.92rem;
    padding: 6px 4px;
    border-bottom: 2px solid transparent;
  }

  nav a.active {
    color: #ff6b35;
    border-color: #ff6b35;
  }

  main {
    flex: 1;
    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    padding: 24px 20px 60px;
    box-sizing: border-box;
  }

  .loading {
    text-align: center;
    color: #999;
    padding: 60px 0;
  }

  footer {
    text-align: center;
    padding: 16px;
    font-size: 0.8rem;
    color: #999;
    border-top: 1px solid #eee;
  }
</style>
