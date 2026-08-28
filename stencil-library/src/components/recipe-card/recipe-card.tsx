import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

/**
 * Displays a single recipe summary (image, title, category/area, favorite toggle).
 * Emits `viewRecipe` and `toggleFavorite` custom events that the host app
 * (SvelteKit) listens to in order to navigate or update state.
 */
@Component({
  tag: 'recipe-card',
  styleUrl: 'recipe-card.css',
  shadow: true,
})
export class RecipeCard {
  /** Unique id of the recipe (from the public API or user-created recipe) */
  @Prop() recipeId: string;

  /** Recipe title */
  @Prop() recipeTitle: string;

  /** Thumbnail image URL */
  @Prop() image: string;

  /** Category, e.g. "Dessert" */
  @Prop() category: string = '';

  /** Area / cuisine, e.g. "Italian" */
  @Prop() area: string = '';

  /** Whether the recipe is currently in the user's favorites */
  @Prop() favorite: boolean = false;

  /** Emitted when the card body (image/title) is clicked -> navigate to details */
  @Event() viewRecipe: EventEmitter<string>;

  /** Emitted when the favorite (heart) icon is clicked */
  @Event() toggleFavorite: EventEmitter<string>;

  private handleView = () => {
    this.viewRecipe.emit(this.recipeId);
  };

  private handleFavorite = (ev: Event) => {
    ev.stopPropagation();
    this.toggleFavorite.emit(this.recipeId);
  };

  render() {
    return (
      <div class="card">
        <div class="media" onClick={this.handleView}>
          {this.image ? <img src={this.image} alt={this.recipeTitle} loading="lazy" /> : <div class="placeholder">No image</div>}
          <button
            class={{ 'fav-btn': true, active: this.favorite }}
            onClick={this.handleFavorite}
            aria-label="Toggle favorite"
            title={this.favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {this.favorite ? '♥' : '♡'}
          </button>
        </div>
        <div class="body" onClick={this.handleView}>
          <h3>{this.recipeTitle}</h3>
          <div class="meta">
            {this.category && <span class="tag">{this.category}</span>}
            {this.area && <span class="tag outline">{this.area}</span>}
          </div>
          <slot name="footer"></slot>
        </div>
      </div>
    );
  }
}
