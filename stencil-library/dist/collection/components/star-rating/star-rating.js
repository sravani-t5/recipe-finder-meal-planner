import { h } from "@stencil/core";
export class StarRating {
    constructor() {
        /** Current rating value */
        this.rating = 0;
        /** Max number of stars */
        this.max = 5;
        /** Read-only display mode (no interaction) */
        this.readonly = false;
        this.hovered = 0;
    }
    select(value) {
        if (this.readonly)
            return;
        this.rating = value;
        this.ratingChange.emit(value);
    }
    render() {
        const stars = Array.from({ length: this.max }, (_, i) => i + 1);
        return (h("div", { key: '4ccdce61fbe9ef7ac5fdb03acac51c633fa265fa', class: "stars", role: "radiogroup", "aria-label": "Rating" }, stars.map(i => (h("span", { class: { star: true, filled: i <= (this.hovered || this.rating), readonly: this.readonly }, onClick: () => this.select(i), onMouseEnter: () => !this.readonly && (this.hovered = i), onMouseLeave: () => !this.readonly && (this.hovered = 0) }, "\u2605")))));
    }
    static get is() { return "star-rating"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["star-rating.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["star-rating.css"]
        };
    }
    static get properties() {
        return {
            "rating": {
                "type": "number",
                "mutable": true,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Current rating value"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "rating",
                "defaultValue": "0"
            },
            "max": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Max number of stars"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max",
                "defaultValue": "5"
            },
            "readonly": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Read-only display mode (no interaction)"
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "readonly",
                "defaultValue": "false"
            }
        };
    }
    static get states() {
        return {
            "hovered": {}
        };
    }
    static get events() {
        return [{
                "method": "ratingChange",
                "name": "ratingChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted with the new rating value when a user clicks a star"
                },
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                }
            }];
    }
}
