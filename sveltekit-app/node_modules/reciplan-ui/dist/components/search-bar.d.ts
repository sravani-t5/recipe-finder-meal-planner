import type { Components, JSX } from "../types/components";

interface SearchBar extends Components.SearchBar, HTMLElement {}
export const SearchBar: {
    prototype: SearchBar;
    new (): SearchBar;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;
