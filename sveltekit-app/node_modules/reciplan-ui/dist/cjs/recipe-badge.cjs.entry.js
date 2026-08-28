'use strict';

var index = require('./index-QIttfWhA.js');

const recipeBadgeCss = () => `:host{display:inline-block;font-family:system-ui, sans-serif}.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font-size:0.75rem;font-weight:600}.primary{background:#fde3cf;color:#a5490c}.secondary{background:#e6e6f7;color:#4b3fa8}.success{background:#d8f5e0;color:#1f8a4c}.warning{background:#fff3cd;color:#92720c}`;

const RecipeBadge = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.label = '';
        /** primary | secondary | success | warning */
        this.variant = 'primary';
    }
    render() {
        return (index.h("span", { key: 'dc92994a392171e6c61699cd0c452c2e1c684c9d', class: `badge ${this.variant}` }, index.h("slot", { key: 'a77dc2ab2f590e412b92eed6bcdc36afdd4e1506', name: "icon" }), this.label));
    }
};
RecipeBadge.style = recipeBadgeCss();

exports.recipe_badge = RecipeBadge;
