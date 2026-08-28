'use strict';

var index = require('./index-QIttfWhA.js');

const appButtonCss = () => `:host{display:inline-block;font-family:system-ui, sans-serif}.btn{border:none;border-radius:8px;padding:10px 18px;font-size:0.9rem;font-weight:600;cursor:pointer;transition:opacity 0.15s ease, transform 0.05s ease}.btn:active{transform:scale(0.98)}.btn:disabled{opacity:0.5;cursor:not-allowed}.primary{background:#ff6b35;color:#fff}.secondary{background:#eef1f5;color:#222}.danger{background:#e0245e;color:#fff}.ghost{background:transparent;color:#ff6b35;border:1px solid #ff6b35}`;

const AppButton = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** primary | secondary | danger | ghost */
        this.variant = 'primary';
        this.disabled = false;
        this.type = 'button';
    }
    render() {
        return (index.h("button", { key: 'ff5ae60125c501c530d3e1689492e222e00b3fa9', class: `btn ${this.variant}`, disabled: this.disabled, type: this.type }, index.h("slot", { key: '6b2fdf9954d069e2a728e1c9220448c60ff93663' })));
    }
};
AppButton.style = appButtonCss();

exports.app_button = AppButton;
