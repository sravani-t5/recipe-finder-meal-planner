import { writable } from 'svelte/store';
import { loadJSON, saveJSON } from '../utils/storage.js';

const KEY = 'rp_favorites';

function createFavoritesStore() {
  const { subscribe, update, set } = writable(loadJSON(KEY, []));

  function persist(list) {
    saveJSON(KEY, list);
    return list;
  }

  return {
    subscribe,
    add(recipe) {
      update(list => {
        if (list.some(r => r.id === recipe.id)) return list;
        return persist([...list, recipe]);
      });
    },
    remove(id) {
      update(list => persist(list.filter(r => r.id !== id)));
    },
    toggle(recipe) {
      update(list => {
        const exists = list.some(r => r.id === recipe.id);
        const next = exists ? list.filter(r => r.id !== recipe.id) : [...list, recipe];
        return persist(next);
      });
    },
    isFavorite(list, id) {
      return list.some(r => r.id === id);
    },
    reset() {
      set(persist([]));
    },
  };
}

export const favorites = createFavoritesStore();
