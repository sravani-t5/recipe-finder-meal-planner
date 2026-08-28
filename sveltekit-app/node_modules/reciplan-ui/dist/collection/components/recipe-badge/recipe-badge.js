import { h } from "@stencil/core";
export class RecipeBadge {
    constructor() {
        this.label = '';
        /** primary | secondary | success | warning */
        this.variant = 'primary';
    }
    render() {
        return (h("span", { key: 'dc92994a392171e6c61699cd0c452c2e1c684c9d', class: `badge ${this.variant}` }, h("slot", { key: 'a77dc2ab2f590e412b92eed6bcdc36afdd4e1506', name: "icon" }), this.label));
    }
    static get is() { return "recipe-badge"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["recipe-badge.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["recipe-badge.css"]
        };
    }
    static get properties() {
        return {
            "label": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": ""
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label",
                "defaultValue": "''"
            },
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "'primary' | 'secondary' | 'success' | 'warning'",
                    "resolved": "\"primary\" | \"secondary\" | \"success\" | \"warning\"",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "primary | secondary | success | warning"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "variant",
                "defaultValue": "'primary'"
            }
        };
    }
}
