import { h } from "@stencil/core";
/**
 * Displays a single recipe summary (image, title, category/area, favorite toggle).
 * Emits `viewRecipe` and `toggleFavorite` custom events that the host app
 * (SvelteKit) listens to in order to navigate or update state.
 */
export class RecipeCard {
    constructor() {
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
        return (h("div", { key: 'a1332dbcca6ac91444a77541e9925184ed37caf5', class: "card" }, h("div", { key: 'ac48669c1a55b56b774c4ffbc23a5815f6f7b1f6', class: "media", onClick: this.handleView }, this.image ? h("img", { src: this.image, alt: this.recipeTitle, loading: "lazy" }) : h("div", { class: "placeholder" }, "No image"), h("button", { key: '405c9bc00b00bd7fabeb2c907cba4ee8eb526a28', class: { 'fav-btn': true, active: this.favorite }, onClick: this.handleFavorite, "aria-label": "Toggle favorite", title: this.favorite ? 'Remove from favorites' : 'Add to favorites' }, this.favorite ? '♥' : '♡')), h("div", { key: '3a05841d72ebc38297063f6a75a8d294159701d7', class: "body", onClick: this.handleView }, h("h3", { key: '8bc781ac90fd3b10c81f908050bb92c7f8d7be14' }, this.recipeTitle), h("div", { key: '0f26ed7154433677d78badf51b00adbc4969c5f5', class: "meta" }, this.category && h("span", { key: 'fb102898d670920aeaa3a01dae13797fadc556e7', class: "tag" }, this.category), this.area && h("span", { key: '68fb9823f12689dd5858d92ffbc548b74815ea8f', class: "tag outline" }, this.area)), h("slot", { key: '165adbe9dc2ae093e8b62829582d968aae6b1d89', name: "footer" }))));
    }
    static get is() { return "recipe-card"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["recipe-card.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["recipe-card.css"]
        };
    }
    static get properties() {
        return {
            "recipeId": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Unique id of the recipe (from the public API or user-created recipe)"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "recipe-id"
            },
            "recipeTitle": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Recipe title"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "recipe-title"
            },
            "image": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Thumbnail image URL"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "image"
            },
            "category": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Category, e.g. \"Dessert\""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "category",
                "defaultValue": "''"
            },
            "area": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Area / cuisine, e.g. \"Italian\""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "area",
                "defaultValue": "''"
            },
            "favorite": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Whether the recipe is currently in the user's favorites"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "favorite",
                "defaultValue": "false"
            }
        };
    }
    static get events() {
        return [{
                "method": "viewRecipe",
                "name": "viewRecipe",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the card body (image/title) is clicked -> navigate to details"
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }, {
                "method": "toggleFavorite",
                "name": "toggleFavorite",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the favorite (heart) icon is clicked"
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }];
    }
}
