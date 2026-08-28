import { EventEmitter } from '../../stencil-public-runtime';
/**
 * Displays a single recipe summary (image, title, category/area, favorite toggle).
 * Emits `viewRecipe` and `toggleFavorite` custom events that the host app
 * (SvelteKit) listens to in order to navigate or update state.
 */
export declare class RecipeCard {
    /** Unique id of the recipe (from the public API or user-created recipe) */
    recipeId: string;
    /** Recipe title */
    recipeTitle: string;
    /** Thumbnail image URL */
    image: string;
    /** Category, e.g. "Dessert" */
    category: string;
    /** Area / cuisine, e.g. "Italian" */
    area: string;
    /** Whether the recipe is currently in the user's favorites */
    favorite: boolean;
    /** Emitted when the card body (image/title) is clicked -> navigate to details */
    viewRecipe: EventEmitter<string>;
    /** Emitted when the favorite (heart) icon is clicked */
    toggleFavorite: EventEmitter<string>;
    private handleView;
    private handleFavorite;
    render(): any;
}
