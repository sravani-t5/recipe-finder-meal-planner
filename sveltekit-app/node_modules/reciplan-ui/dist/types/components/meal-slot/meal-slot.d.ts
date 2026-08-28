import { EventEmitter } from '../../stencil-public-runtime';
/**
 * A single day/meal-slot cell used in the Weekly Meal Planner grid.
 * Shows the assigned recipe (if any) and lets the user assign/remove one.
 */
export declare class MealSlot {
    day: string;
    /** Optional meal type label, e.g. "Breakfast" / "Lunch" / "Dinner" */
    mealType: string;
    recipeTitle: string;
    recipeImage: string;
    /** Emitted when the empty slot is clicked -> host opens a recipe picker */
    assignMeal: EventEmitter<{
        day: string;
        mealType: string;
    }>;
    /** Emitted when the remove (x) button on a filled slot is clicked */
    removeMeal: EventEmitter<{
        day: string;
        mealType: string;
    }>;
    private handleClick;
    private handleRemove;
    render(): any;
}
