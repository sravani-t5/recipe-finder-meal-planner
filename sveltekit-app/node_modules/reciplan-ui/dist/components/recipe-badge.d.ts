import type { Components, JSX } from "../types/components";

interface RecipeBadge extends Components.RecipeBadge, HTMLElement {}
export const RecipeBadge: {
    prototype: RecipeBadge;
    new (): RecipeBadge;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
