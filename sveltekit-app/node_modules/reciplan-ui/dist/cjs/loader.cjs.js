'use strict';

var index = require('./index-QIttfWhA.js');
var appGlobals = require('./app-globals-V2Kpy_OQ.js');

const defineCustomElements = async (win, options) => {
  if (typeof window === 'undefined') return undefined;
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["app-button.cjs",[[257,"app-button",{"variant":[1],"disabled":[4],"type":[1]}]]],["meal-slot.cjs",[[257,"meal-slot",{"day":[1],"mealType":[1,"meal-type"],"recipeTitle":[1,"recipe-title"],"recipeImage":[1,"recipe-image"]}]]],["recipe-badge.cjs",[[257,"recipe-badge",{"label":[1],"variant":[1]}]]],["recipe-card.cjs",[[257,"recipe-card",{"recipeId":[1,"recipe-id"],"recipeTitle":[1,"recipe-title"],"image":[1],"category":[1],"area":[1],"favorite":[4]}]]],["search-bar.cjs",[[257,"search-bar",{"value":[1],"placeholder":[1]}]]],["star-rating.cjs",[[1,"star-rating",{"rating":[1026],"max":[2],"readonly":[4],"hovered":[32]}]]]], options);
};

exports.setNonce = index.setNonce;
exports.defineCustomElements = defineCustomElements;
