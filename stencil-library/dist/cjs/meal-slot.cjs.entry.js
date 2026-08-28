'use strict';

var index = require('./index-QIttfWhA.js');

const mealSlotCss = () => `:host{display:block;font-family:system-ui, sans-serif}.slot{min-height:92px;border:1.5px dashed #d8d8d8;border-radius:10px;padding:8px;cursor:pointer;position:relative;background:#fafafa}.slot:not(.empty){border-style:solid;border-color:#ffd7c2;background:#fff}.meal-type{font-size:0.68rem;text-transform:uppercase;letter-spacing:0.04em;color:#999;margin-bottom:4px}.empty-state{display:flex;align-items:center;justify-content:center;height:50px;color:#b3b3b3;font-size:0.85rem}.filled-state{display:flex;align-items:center;gap:8px}.filled-state img{width:36px;height:36px;border-radius:6px;object-fit:cover}.title{font-size:0.82rem;flex:1;color:#222}.remove-btn{border:none;background:transparent;color:#999;cursor:pointer;font-size:0.8rem}.remove-btn:hover{color:#e0245e}`;

const MealSlot = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.assignMeal = index.createEvent(this, "assignMeal");
        this.removeMeal = index.createEvent(this, "removeMeal");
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
        return (index.h("div", { key: 'a2f835d54db1b1d2bc88a520c29a36a57da10c6e', class: { slot: true, empty: isEmpty }, onClick: this.handleClick }, this.mealType && index.h("div", { key: '6e8cb9e4570f7ce56180579e835ab9d445008ec7', class: "meal-type" }, this.mealType), isEmpty ? (index.h("div", { class: "empty-state" }, "+ Add recipe")) : (index.h("div", { class: "filled-state" }, this.recipeImage && index.h("img", { src: this.recipeImage, alt: this.recipeTitle }), index.h("span", { class: "title" }, this.recipeTitle), index.h("button", { class: "remove-btn", onClick: this.handleRemove, "aria-label": "Remove meal" }, "\u2715"))), index.h("slot", { key: 'a7dfce991b1ac854456205a82aa8d2850df5f140' })));
    }
};
MealSlot.style = mealSlotCss();

exports.meal_slot = MealSlot;
