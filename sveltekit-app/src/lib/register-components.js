export async function registerReciplanUI() {
  await Promise.all([
    import('reciplan-ui/dist/components/recipe-card.js'),
    import('reciplan-ui/dist/components/star-rating.js'),
    import('reciplan-ui/dist/components/recipe-badge.js'),
    import('reciplan-ui/dist/components/app-button.js'),
    import('reciplan-ui/dist/components/meal-slot.js'),
    import('reciplan-ui/dist/components/search-bar.js'),
  ]);
}