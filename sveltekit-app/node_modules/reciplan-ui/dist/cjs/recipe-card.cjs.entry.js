'use strict';

var index = require('./index-QIttfWhA.js');

const recipeCardCss = () => `:host{display:block;font-family:system-ui, sans-serif}.card{border-radius:14px;overflow:hidden;background:var(--card-bg, #fff);box-shadow:0 2px 10px rgba(0, 0, 0, 0.08);transition:transform 0.15s ease, box-shadow 0.15s ease;cursor:pointer}.card:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0, 0, 0, 0.12)}.media{position:relative;aspect-ratio:4 / 3;background:#f0f0f0}.media img{width:100%;height:100%;object-fit:cover;display:block}.placeholder{display:flex;align-items:center;justify-content:center;height:100%;color:#999}.fav-btn{position:absolute;top:8px;right:8px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(255, 255, 255, 0.9);font-size:18px;cursor:pointer;color:#666;display:flex;align-items:center;justify-content:center}.fav-btn.active{color:#e0245e}.body{padding:12px 14px}h3{margin:0 0 6px;font-size:1rem;color:#1a1a1a}.meta{display:flex;gap:6px;flex-wrap:wrap}.tag{font-size:0.72rem;padding:2px 8px;border-radius:999px;background:#ffe8d6;color:#a5490c}.tag.outline{background:transparent;border:1px solid #ddd;color:#666}`;

const RecipeCard = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.viewRecipe = index.createEvent(this, "viewRecipe");
        this.toggleFavorite = index.createEvent(this, "toggleFavorite");
        /** Category, e.g. "Dessert" */
        this.category = '';
        /** Area / cuisine, e.g. "Italian" */
        this.area = '';
        /** Whether the recipe is currently in the user's favorites */
        this.favorite = false;
        this.handleView = () => {
            this.viewRecipe.emit(this.recipeId);
        };
        this.handleFavorite = (ev) => {
            ev.stopPropagation();
            this.toggleFavorite.emit(this.recipeId);
        };
    }
    render() {
        return (index.h("div", { key: 'a1332dbcca6ac91444a77541e9925184ed37caf5', class: "card" }, index.h("div", { key: 'ac48669c1a55b56b774c4ffbc23a5815f6f7b1f6', class: "media", onClick: this.handleView }, this.image ? index.h("img", { src: this.image, alt: this.recipeTitle, loading: "lazy" }) : index.h("div", { class: "placeholder" }, "No image"), index.h("button", { key: '405c9bc00b00bd7fabeb2c907cba4ee8eb526a28', class: { 'fav-btn': true, active: this.favorite }, onClick: this.handleFavorite, "aria-label": "Toggle favorite", title: this.favorite ? 'Remove from favorites' : 'Add to favorites' }, this.favorite ? '♥' : '♡')), index.h("div", { key: '3a05841d72ebc38297063f6a75a8d294159701d7', class: "body", onClick: this.handleView }, index.h("h3", { key: '8bc781ac90fd3b10c81f908050bb92c7f8d7be14' }, this.recipeTitle), index.h("div", { key: '0f26ed7154433677d78badf51b00adbc4969c5f5', class: "meta" }, this.category && index.h("span", { key: 'fb102898d670920aeaa3a01dae13797fadc556e7', class: "tag" }, this.category), this.area && index.h("span", { key: '68fb9823f12689dd5858d92ffbc548b74815ea8f', class: "tag outline" }, this.area)), index.h("slot", { key: '165adbe9dc2ae093e8b62829582d968aae6b1d89', name: "footer" }))));
    }
};
RecipeCard.style = recipeCardCss();

exports.recipe_card = RecipeCard;
