'use strict';

var index = require('./index-QIttfWhA.js');
var appGlobals = require('./app-globals-V2Kpy_OQ.js');

var _documentCurrentScript = typeof document !== 'undefined' ? document.currentScript : null;
/*
 Stencil Client Patch Browser v4.44.1 | MIT Licensed | https://stenciljs.com
 */

var patchBrowser = () => {
  const importMeta = (typeof document === 'undefined' ? require('u' + 'rl').pathToFileURL(__filename).href : (_documentCurrentScript && _documentCurrentScript.tagName.toUpperCase() === 'SCRIPT' && _documentCurrentScript.src || new URL('reciplan-ui.cjs.js', document.baseURI).href));
  const opts = {};
  if (importMeta !== "") {
    opts.resourcesUrl = new URL(".", importMeta).href;
  }
  return index.promiseResolve(opts);
};

patchBrowser().then(async (options) => {
  await appGlobals.globalScripts();
  return index.bootstrapLazy([["app-button.cjs",[[257,"app-button",{"variant":[1],"disabled":[4],"type":[1]}]]],["meal-slot.cjs",[[257,"meal-slot",{"day":[1],"mealType":[1,"meal-type"],"recipeTitle":[1,"recipe-title"],"recipeImage":[1,"recipe-image"]}]]],["recipe-badge.cjs",[[257,"recipe-badge",{"label":[1],"variant":[1]}]]],["recipe-card.cjs",[[257,"recipe-card",{"recipeId":[1,"recipe-id"],"recipeTitle":[1,"recipe-title"],"image":[1],"category":[1],"area":[1],"favorite":[4]}]]],["search-bar.cjs",[[257,"search-bar",{"value":[1],"placeholder":[1]}]]],["star-rating.cjs",[[1,"star-rating",{"rating":[1026],"max":[2],"readonly":[4],"hovered":[32]}]]]], options);
});

exports.setNonce = index.setNonce;
