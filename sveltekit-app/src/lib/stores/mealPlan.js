import { writable } from 'svelte/store';
import { loadJSON, saveJSON } from '../utils/storage.js';

const KEY = 'rp_meal_plan';

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'];

// Shape: { "Monday-Breakfast": { id, title, image }, ... }
function emptyPlan() {
  const plan = {};
  for (const day of DAYS) {
    for (const type of MEAL_TYPES) {
      plan[`${day}-${type}`] = null;
    }
  }
  return plan;
}

function createMealPlanStore() {
  const { subscribe, update, set } = writable(loadJSON(KEY, emptyPlan()));

  function persist(plan) {
    saveJSON(KEY, plan);
    return plan;
  }

  return {
    subscribe,
    assign(day, mealType, recipe) {
      update(plan => persist({ ...plan, [`${day}-${mealType}`]: recipe }));
    },
    remove(day, mealType) {
      update(plan => persist({ ...plan, [`${day}-${mealType}`]: null }));
    },
    clearWeek() {
      set(persist(emptyPlan()));
    },
  };
}

export const mealPlan = createMealPlanStore();
