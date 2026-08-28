import { h } from "@stencil/core";
export class SearchBar {
    constructor() {
        this.value = '';
        this.placeholder = 'Search recipes…';
        this.onInput = (ev) => {
            const val = ev.target.value;
            this.searchChange.emit(val);
        };
        this.onKeyDown = (ev) => {
            if (ev.key === 'Enter') {
                this.searchSubmit.emit(ev.target.value);
            }
        };
    }
    render() {
        return (h("div", { key: '1b75410d5c8f2d2ff7c5dc9c7d6d2dc433f02c47', class: "wrapper" }, h("input", { key: '5d317a56fbaab14704d7f2c9ec7a3864880b9fba', type: "text", value: this.value, placeholder: this.placeholder, onInput: this.onInput, onKeyDown: this.onKeyDown }), h("button", { key: '8be94c9084f65c945103f6c338597401c6e41471', class: "submit-btn", onClick: () => this.searchSubmit.emit(this.value), "aria-label": "Search" }, "\uD83D\uDD0D"), h("div", { key: '6418ca7ac8843841b5b9a88b209d344f8d1e889e', class: "filters" }, h("slot", { key: '862babc1a4bc1c4b8fd6ed0004bc22c42a9fbaec', name: "filters" }))));
    }
    static get is() { return "search-bar"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["search-bar.css"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["search-bar.css"]
        };
    }
    static get properties() {
        return {
            "value": {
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
                "attribute": "value",
                "defaultValue": "''"
            },
            "placeholder": {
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
                "attribute": "placeholder",
                "defaultValue": "'Search recipes\u2026'"
            }
        };
    }
    static get events() {
        return [{
                "method": "searchChange",
                "name": "searchChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted on every keystroke with the current input value"
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }, {
                "method": "searchSubmit",
                "name": "searchSubmit",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user presses Enter or clicks the search button"
                },
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                }
            }];
    }
}
