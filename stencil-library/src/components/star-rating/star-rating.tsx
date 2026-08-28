import { Component, Prop, Event, EventEmitter, h, State } from '@stencil/core';

@Component({
  tag: 'star-rating',
  styleUrl: 'star-rating.css',
  shadow: true,
})
export class StarRating {
  /** Current rating value */
  @Prop({ mutable: true }) rating: number = 0;

  /** Max number of stars */
  @Prop() max: number = 5;

  /** Read-only display mode (no interaction) */
  @Prop() readonly: boolean = false;

  @State() hovered: number = 0;

  /** Emitted with the new rating value when a user clicks a star */
  @Event() ratingChange: EventEmitter<number>;

  private select(value: number) {
    if (this.readonly) return;
    this.rating = value;
    this.ratingChange.emit(value);
  }

  render() {
    const stars = Array.from({ length: this.max }, (_, i) => i + 1);
    return (
      <div class="stars" role="radiogroup" aria-label="Rating">
        {stars.map(i => (
          <span
            class={{ star: true, filled: i <= (this.hovered || this.rating), readonly: this.readonly }}
            onClick={() => this.select(i)}
            onMouseEnter={() => !this.readonly && (this.hovered = i)}
            onMouseLeave={() => !this.readonly && (this.hovered = 0)}
          >
            ★
          </span>
        ))}
      </div>
    );
  }
}
