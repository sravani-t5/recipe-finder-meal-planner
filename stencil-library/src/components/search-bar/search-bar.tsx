import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

@Component({
  tag: 'search-bar',
  styleUrl: 'search-bar.css',
  shadow: true,
})
export class SearchBar {
  @Prop() value: string = '';

  @Prop() placeholder: string = 'Search recipes…';

  /** Emitted on every keystroke with the current input value */
  @Event() searchChange: EventEmitter<string>;

  /** Emitted when the user presses Enter or clicks the search button */
  @Event() searchSubmit: EventEmitter<string>;

  private onInput = (ev: Event) => {
    const val = (ev.target as HTMLInputElement).value;
    this.searchChange.emit(val);
  };

  private onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Enter') {
      this.searchSubmit.emit((ev.target as HTMLInputElement).value);
    }
  };

  render() {
    return (
      <div class="wrapper">
        <input
          type="text"
          value={this.value}
          placeholder={this.placeholder}
          onInput={this.onInput}
          onKeyDown={this.onKeyDown}
        />
        <button class="submit-btn" onClick={() => this.searchSubmit.emit(this.value)} aria-label="Search">
          🔍
        </button>
        <div class="filters">
          <slot name="filters"></slot>
        </div>
      </div>
    );
  }
}
