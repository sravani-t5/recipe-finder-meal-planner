export function validateRecipe(recipe) {
  const errors = {};

  if (!recipe.title || !recipe.title.trim()) {
    errors.title = 'Title is required.';
  } else if (recipe.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters.';
  }

  if (!recipe.category || !recipe.category.trim()) {
    errors.category = 'Category is required.';
  }

  if (!recipe.ingredientsText || !recipe.ingredientsText.trim()) {
    errors.ingredientsText = 'Add at least one ingredient (one per line).';
  }

  if (!recipe.instructions || recipe.instructions.trim().length < 10) {
    errors.instructions = 'Instructions must be at least 10 characters.';
  }

  if (recipe.image && !/^https?:\/\/.+/i.test(recipe.image)) {
    errors.image = 'Image must be a valid URL (or leave it blank).';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function parseIngredientsText(text) {
  return (text || '')
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => ({ name: line, measure: '' }));
}
