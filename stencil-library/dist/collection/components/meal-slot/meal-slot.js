import { h } from "@stencil/core";
/**
 * A single day/meal-slot cell used in the Weekly Meal Planner grid.
 * Shows the assigned recipe (if any) and lets the user assign/remove one.
 */
export class MealSlot {
    constructor() {
        /** Optional meal type label, e.g. "Breakfast" / "Lunch" / "Dinner" */
        this.mealType = '';
        this.recipeTitle = '';
        this.recipeImage = '';
        this.handleClick = () => {
            if (!this.recipeTitle) {
                this.assignMeal.emit({ day: this.day, mealType: this.mealType });
            }
        };
        this.handleRemove = (ev) => {
            ev.stopPropagation();
            this.removeMeal.emit({ day: this.day, mealType: this.mealType });
        };
    }
    render() {
        const isEmpty = !this.recipeTitle;
        return (h("div", { key: 'a2f835d54db1b1d2bc88a520c29a36a57da10c6e', class: { slot: true, empty: isEmpty }, onClick: this.handleClick }, this.mealType && h("div", { key: '6e8cb9e4570f7ce56180579e835ab9d445008ec7', class: "meal-type" }, this.mealType), isEmpty ? (h("div", { class: "empty-state" }, "+ Add recipe")) : (h("div", { class: "filled-state" }, this.recipeImage && h("img", { src: this.recipeImage, alt: this.recipeTitle }), h("span", { class: "title" }, this.recipeTitle), h("button", { class: "remove-btn", onClick: this.handleRemove, "aria-label": "Remove meal" }, "\u2715"))), h("slot", { key: 'a7dfce991b1ac854456205a82aa8d2850df5f140' })));
    }
    static get is() { return "meal-slot"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["meal-slot.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["meal-slot.css"]
        };
    }
    static get properties() {
        return {
            "day": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "day"
            },
            "mealType": {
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
                    "text": "Optional meal type label, e.g. \"Breakfast\" / \"Lunch\" / \"Dinner\""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "meal-type",
                "defaultValue": "''"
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "recipe-title",
                "defaultValue": "''"
            },
            "recipeImage": {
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
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "recipe-image",
                "defaultValue": "''"
            }
        };
    }
    static get events() {
        return [{
                "method": "assignMeal",
                "name": "assignMeal",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the empty slot is clicked -> host opens a recipe picker"
                },
                "complexType": {
                    "original": "{ day: string; mealType: string }",
                    "resolved": "{ day: string; mealType: string; }",
                    "references": {}
                }
            }, {
                "method": "removeMeal",
                "name": "removeMeal",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the remove (x) button on a filled slot is clicked"
                },
                "complexType": {
                    "original": "{ day: string; mealType: string }",
                    "resolved": "{ day: string; mealType: string; }",
                    "references": {}
                }
            }];
    }
}
