import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

/**
 * A single day/meal-slot cell used in the Weekly Meal Planner grid.
 * Shows the assigned recipe (if any) and lets the user assign/remove one.
 */
@Component({
  tag: 'meal-slot',
  styleUrl: 'meal-slot.css',
  shadow: true,
})
export class MealSlot {
  @Prop() day: string;

  /** Optional meal type label, e.g. "Breakfast" / "Lunch" / "Dinner" */
  @Prop() mealType: string = '';

  @Prop() recipeTitle: string = '';

  @Prop() recipeImage: string = '';

  /** Emitted when the empty slot is clicked -> host opens a recipe picker */
  @Event() assignMeal: EventEmitter<{ day: string; mealType: string }>;

  /** Emitted when the remove (x) button on a filled slot is clicked */
  @Event() removeMeal: EventEmitter<{ day: string; mealType: string }>;

  private handleClick = () => {
    if (!this.recipeTitle) {
      this.assignMeal.emit({ day: this.day, mealType: this.mealType });
    }
  };

  private handleRemove = (ev: Event) => {
    ev.stopPropagation();
    this.removeMeal.emit({ day: this.day, mealType: this.mealType });
  };

  render() {
    const isEmpty = !this.recipeTitle;
    return (
      <div class={{ slot: true, empty: isEmpty }} onClick={this.handleClick}>
        {this.mealType && <div class="meal-type">{this.mealType}</div>}
        {isEmpty ? (
          <div class="empty-state">+ Add recipe</div>
        ) : (
          <div class="filled-state">
            {this.recipeImage && <img src={this.recipeImage} alt={this.recipeTitle} />}
            <span class="title">{this.recipeTitle}</span>
            <button class="remove-btn" onClick={this.handleRemove} aria-label="Remove meal">✕</button>
          </div>
        )}
        <slot></slot>
      </div>
    );
  }
}
