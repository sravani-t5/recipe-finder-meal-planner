'use strict';

var index = require('./index-QIttfWhA.js');

const searchBarCss = () => `:host{display:block;font-family:system-ui, sans-serif}.wrapper{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:1px solid #e2e2e2;border-radius:12px;padding:8px 12px}input{flex:1;min-width:180px;border:none;outline:none;font-size:0.95rem;padding:6px 4px}.submit-btn{border:none;background:#ff6b35;color:#fff;border-radius:8px;width:34px;height:34px;cursor:pointer}.filters{display:flex;gap:8px;align-items:center}`;

const SearchBar = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.searchChange = index.createEvent(this, "searchChange");
        this.searchSubmit = index.createEvent(this, "searchSubmit");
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
        return (index.h("div", { key: '1b75410d5c8f2d2ff7c5dc9c7d6d2dc433f02c47', class: "wrapper" }, index.h("input", { key: '5d317a56fbaab14704d7f2c9ec7a3864880b9fba', type: "text", value: this.value, placeholder: this.placeholder, onInput: this.onInput, onKeyDown: this.onKeyDown }), index.h("button", { key: '8be94c9084f65c945103f6c338597401c6e41471', class: "submit-btn", onClick: () => this.searchSubmit.emit(this.value), "aria-label": "Search" }, "\uD83D\uDD0D"), index.h("div", { key: '6418ca7ac8843841b5b9a88b209d344f8d1e889e', class: "filters" }, index.h("slot", { key: '862babc1a4bc1c4b8fd6ed0004bc22c42a9fbaec', name: "filters" }))));
    }
};
SearchBar.style = searchBarCss();

exports.search_bar = SearchBar;
