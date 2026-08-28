import { writable } from 'svelte/store';
import { loadJSON, saveJSON } from '../utils/storage.js';

const KEY = 'rp_user_recipes';

function uid() {
  return 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function createUserRecipesStore() {
  const { subscribe, update } = writable(loadJSON(KEY, []));

  function persist(list) {
    saveJSON(KEY, list);
    return list;
  }

  return {
    subscribe,
    add(recipe) {
      const newRecipe = { ...recipe, id: uid(), isExternal: false, createdAt: Date.now() };
      update(list => persist([newRecipe, ...list]));
      return newRecipe;
    },
    update(id, changes) {
      update(list => persist(list.map(r => (r.id === id ? { ...r, ...changes } : r))));
    },
    remove(id) {
      update(list => persist(list.filter(r => r.id !== id)));
    },
    getById(list, id) {
      return list.find(r => r.id === id);
    },
  };
}

export const userRecipes = createUserRecipesStore();
