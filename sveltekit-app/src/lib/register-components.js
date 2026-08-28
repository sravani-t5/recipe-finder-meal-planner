// Dynamically loads the published Stencil component library's loader and
// defines the custom elements in the browser. Called once from the root
// layout. Must run client-side only (custom elements need a real DOM/window).
export async function registerReciplanUI() {
  // Importing "reciplan-ui" directly only gives us TypeScript types.
  // The actual runtime code that registers <recipe-card>, <star-rating>,
  // etc. as real custom elements lives in the package's "loader" entry.
  const { defineCustomElements } = await import('reciplan-ui/loader');
  await defineCustomElements();
}