import type { Components, JSX } from "../types/components";

interface MealSlot extends Components.MealSlot, HTMLElement {}
export const MealSlot: {
    prototype: MealSlot;
    new (): MealSlot;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
