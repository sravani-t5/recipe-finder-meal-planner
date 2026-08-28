import { p as promiseResolve, b as bootstrapLazy } from './index-BLJrasXx.js';
export { s as setNonce } from './index-BLJrasXx.js';
import { g as globalScripts } from './app-globals-DQuL1Twl.js';

/*
 Stencil Client Patch Browser v4.44.1 | MIT Licensed | https://stenciljs.com
 */

var patchBrowser = () => {
  const importMeta = import.meta.url;
  const opts = {};
  if (importMeta !== "") {
    opts.resourcesUrl = new URL(".", importMeta).href;
  }
  return promiseResolve(opts);
};

patchBrowser().then(async (options) => {
  await globalScripts();
  return bootstrapLazy([["app-button",[[257,"app-button",{"variant":[1],"disabled":[4],"type":[1]}]]],["meal-slot",[[257,"meal-slot",{"day":[1],"mealType":[1,"meal-type"],"recipeTitle":[1,"recipe-title"],"recipeImage":[1,"recipe-image"]}]]],["recipe-badge",[[257,"recipe-badge",{"label":[1],"variant":[1]}]]],["recipe-card",[[257,"recipe-card",{"recipeId":[1,"recipe-id"],"recipeTitle":[1,"recipe-title"],"image":[1],"category":[1],"area":[1],"favorite":[4]}]]],["search-bar",[[257,"search-bar",{"value":[1],"placeholder":[1]}]]],["star-rating",[[1,"star-rating",{"rating":[1026],"max":[2],"readonly":[4],"hovered":[32]}]]]], options);
});
