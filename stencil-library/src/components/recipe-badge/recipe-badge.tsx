import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'recipe-badge',
  styleUrl: 'recipe-badge.css',
  shadow: true,
})
export class RecipeBadge {
  @Prop() label: string = '';

  /** primary | secondary | success | warning */
  @Prop() variant: 'primary' | 'secondary' | 'success' | 'warning' = 'primary';

  render() {
    return (
      <span class={`badge ${this.variant}`}>
        <slot name="icon"></slot>
        {this.label}
      </span>
    );
  }
}
