import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter(),
  },

  // Tell the Svelte compiler to treat all of reciplan-ui's tags
  // as custom elements, not unknown Svelte components.
  compilerOptions: {
    customElement: false,
  },
};

export default config;
