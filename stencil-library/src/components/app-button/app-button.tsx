import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'app-button',
  styleUrl: 'app-button.css',
  shadow: true,
})
export class AppButton {
  /** primary | secondary | danger | ghost */
  @Prop() variant: 'primary' | 'secondary' | 'danger' | 'ghost' = 'primary';

  @Prop() disabled: boolean = false;

  @Prop() type: 'button' | 'submit' | 'reset' = 'button';

  render() {
    return (
      <button class={`btn ${this.variant}`} disabled={this.disabled} type={this.type}>
        <slot></slot>
      </button>
    );
  }
}
