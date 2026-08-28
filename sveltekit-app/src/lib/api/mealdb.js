// Thin client for TheMealDB public recipe API (https://www.themealdb.com/api.php).
// The free "1" test key is allowed for search/lookup/filter/random endpoints.
const BASE = 'https://www.themealdb.com/api/json/v1/1';

function mapMeal(meal) {
  if (!meal) return null;
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ name: ing.trim(), measure: (measure || '').trim() });
    }
  }
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    area: meal.strArea,
    instructions: meal.strInstructions,
    tags: meal.strTags ? meal.strTags.split(',') : [],
    youtube: meal.strYoutube,
    source: meal.strSource,
    ingredients,
    isExternal: true,
  };
}

export async function searchRecipes(query) {
  const res = await fetch(`${BASE}/search.php?s=${encodeURIComponent(query || '')}`);
  const data = await res.json();
  return (data.meals || []).map(mapMeal);
}

export async function getRecipeById(id) {
  const res = await fetch(`${BASE}/lookup.php?i=${encodeURIComponent(id)}`);
  const data = await res.json();
  return mapMeal((data.meals || [])[0]);
}

export async function getCategories() {
  const res = await fetch(`${BASE}/categories.php`);
  const data = await res.json();
  return data.categories || [];
}

export async function filterByCategory(category) {
  const res = await fetch(`${BASE}/filter.php?c=${encodeURIComponent(category)}`);
  const data = await res.json();
  return (data.meals || []).map(m => ({
    id: m.idMeal,
    title: m.strMeal,
    image: m.strMealThumb,
    isExternal: true,
  }));
}

export async function filterByArea(area) {
  const res = await fetch(`${BASE}/filter.php?a=${encodeURIComponent(area)}`);
  const data = await res.json();
  return (data.meals || []).map(m => ({
    id: m.idMeal,
    title: m.strMeal,
    image: m.strMealThumb,
    isExternal: true,
  }));
}

export async function getRandomRecipes(count = 8) {
  const results = await Promise.all(Array.from({ length: count }, () => fetch(`${BASE}/random.php`).then(r => r.json())));
  return results.map(d => mapMeal(d.meals[0]));
}
