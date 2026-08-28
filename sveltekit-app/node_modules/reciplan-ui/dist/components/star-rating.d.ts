import type { Components, JSX } from "../types/components";

interface StarRating extends Components.StarRating, HTMLElement {}
export const StarRating: {
    prototype: StarRating;
    new (): StarRating;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
